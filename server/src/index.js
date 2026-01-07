require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const bcrypt = require("bcryptjs");

const { connect } = require("./db");
const { metricsMiddleware, metricsHandler } = require("./metrics");

const app = express();
const PORT = process.env.PORT || 8080;
const origin = process.env.CORS_ORIGIN || "*";

app.use(helmet());
app.use(cors({ origin }));
app.use(express.json());
app.use(morgan("dev"));
app.use(metricsMiddleware);

// Health
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Seed minimal courses (first time only)
async function seedCourses(db) {
  const count = await db.collection("courses").countDocuments();
  if (count > 0) return;
  const seed = [
    {
      code: "CS101",
      title: "Introduction to Programming",
      dept: "CS",
      level: 100,
      credits: 3,
      days: ["Mon", "Wed"],
      start: "09:00",
      end: "10:15",
      instructor: "Dr. Rivera",
      location: "ENG-201",
      capacity: 40,
      enrolled: 12,
    },
    {
      code: "CS204",
      title: "Data Structures",
      dept: "CS",
      level: 200,
      credits: 4,
      days: ["Tue", "Thu"],
      start: "11:00",
      end: "12:15",
      instructor: "Prof. Khan",
      location: "ENG-305",
      capacity: 35,
      enrolled: 26,
    },
  ];
  await db.collection("courses").insertMany(seed);
}

// Signup
app.post("/api/signup", async (req, res) => {
  const { fullName, email, studentId, program, yearOfStudy, dob, password } =
    req.body || {};
  if (
    !fullName ||
    !email ||
    !studentId ||
    !program ||
    !yearOfStudy ||
    !dob ||
    !password
  ) {
    return res.status(400).json({ error: "Missing fields" });
  }
  try {
    const db = await connect();
    const hashed = await bcrypt.hash(password, 10);
    const doc = {
      studentId,
      fullName,
      email,
      program,
      yearOfStudy: Number(yearOfStudy),
      dob,
      password: hashed,
      registrations: [],
      holds: 0,
    };
    await db.collection("students").insertOne(doc);
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error("SIGNUP_ERROR:", err);
    if (err.code === 11000)
      return res.status(409).json({ error: "Student ID already exists" });
    res.status(500).json({ error: "Server error" });
  }
});

// Login
app.post("/api/login", async (req, res) => {
  const { studentId, password } = req.body || {};
  if (!studentId || !password)
    return res.status(400).json({ error: "Missing credentials" });
  try {
    const db = await connect();
    const user = await db.collection("students").findOne({ studentId });
    if (!user) return res.status(404).json({ error: "No account found" });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: "Incorrect password" });
    res.json({
      ok: true,
      user: {
        studentId: user.studentId,
        fullName: user.fullName,
        email: user.email,
        program: user.program,
        yearOfStudy: user.yearOfStudy,
        dob: user.dob,
      },
    });
  } catch (err) {
    console.error("LOGIN_ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Courses
app.get("/api/courses", async (req, res) => {
  try {
    const db = await connect();
    await seedCourses(db);
    const arr = await db.collection("courses").find({}).toArray();
    res.json(arr);
  } catch (err) {
    console.error("COURSES_ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Metrics for Prometheus
app.get("/metrics", metricsHandler);

// Serve existing frontend (optional): serves files from project root
app.use("/", express.static("../"));

app.listen(PORT, () => {
  console.log(`Server listening on :${PORT}`);
});
