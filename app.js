// EduReg Client App - Frontend Only (No Backend)
// All data stored in localStorage

(function () {
  const PAGE = document.documentElement.getAttribute("data-page") || "";

  // Utilities
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const show = (el) => el && el.classList.remove("hidden");
  const hide = (el) => el && el.classList.add("hidden");

  const toastEl = document.getElementById("toast");
  const toast = (msg, timeout = 2200) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    show(toastEl);
    setTimeout(() => hide(toastEl), timeout);
  };

  const nowYear = () => {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  };

  // LocalStorage Keys
  const LS_KEYS = {
    students: "edureg:students",
    courses: "edureg:courses",
    currentUser: "edureg:currentUser",
    announcements: "edureg:announcements",
    calendar: "edureg:calendar",
    exams: "edureg:exams",
    library: "edureg:library",
  };

  // Session Management
  function getCurrentUserId() {
    return localStorage.getItem(LS_KEYS.currentUser);
  }

  function setCurrentUserId(id) {
    if (id) localStorage.setItem(LS_KEYS.currentUser, id);
    else localStorage.removeItem(LS_KEYS.currentUser);
  }

  function getCurrentUser() {
    const id = getCurrentUserId();
    if (!id) return null;
    const students = JSON.parse(localStorage.getItem(LS_KEYS.students) || "[]");
    return students.find((s) => s.studentId === id);
  }

  function updateCurrentUser(updates) {
    const id = getCurrentUserId();
    if (!id) return;
    const students = JSON.parse(localStorage.getItem(LS_KEYS.students) || "[]");
    const index = students.findIndex((s) => s.studentId === id);
    if (index >= 0) {
      students[index] = { ...students[index], ...updates };
      localStorage.setItem(LS_KEYS.students, JSON.stringify(students));
    }
  }

  // Simple password encoding (frontend only)
  function encodePassword(password) {
    return btoa(password);
  }

  function verifyPassword(password, encoded) {
    return btoa(password) === encoded;
  }

  // Data Initialization
  function initializeData() {
    // Initialize courses if not exists
    if (!localStorage.getItem(LS_KEYS.courses)) {
      const courses = [
        // Computer Science
        {
          code: "CS101",
          title: "Introduction to Programming",
          dept: "Computer Science",
          level: 100,
          credits: 3,
          instructor: "Dr. Rivera",
          days: ["Mon", "Wed"],
          start: "09:00",
          end: "10:15",
          location: "ENG-201",
          capacity: 40,
          enrolled: 12,
          description: "Fundamentals of programming using Python",
        },
        {
          code: "CS204",
          title: "Data Structures",
          dept: "Computer Science",
          level: 200,
          credits: 4,
          instructor: "Prof. Khan",
          days: ["Tue", "Thu"],
          start: "11:00",
          end: "12:15",
          location: "ENG-305",
          capacity: 35,
          enrolled: 26,
          description: "Arrays, linked lists, trees, graphs",
        },
        {
          code: "CS301",
          title: "Algorithms",
          dept: "Computer Science",
          level: 300,
          credits: 4,
          instructor: "Dr. Smith",
          days: ["Mon", "Wed", "Fri"],
          start: "14:00",
          end: "15:00",
          location: "ENG-401",
          capacity: 30,
          enrolled: 18,
          description: "Algorithm design and analysis",
        },
        {
          code: "CS305",
          title: "Database Systems",
          dept: "Computer Science",
          level: 300,
          credits: 3,
          instructor: "Prof. Lee",
          days: ["Tue", "Thu"],
          start: "13:00",
          end: "14:15",
          location: "ENG-210",
          capacity: 35,
          enrolled: 22,
          description: "SQL, NoSQL, database design",
        },
        {
          code: "CS402",
          title: "Artificial Intelligence",
          dept: "Computer Science",
          level: 400,
          credits: 4,
          instructor: "Dr. Johnson",
          days: ["Mon", "Wed"],
          start: "10:30",
          end: "11:45",
          location: "ENG-501",
          capacity: 25,
          enrolled: 20,
          description: "ML, neural networks, AI fundamentals",
        },
        {
          code: "CS410",
          title: "Computer Networks",
          dept: "Computer Science",
          level: 400,
          credits: 3,
          instructor: "Prof. Davis",
          days: ["Tue", "Thu"],
          start: "15:00",
          end: "16:15",
          location: "ENG-405",
          capacity: 30,
          enrolled: 15,
          description: "TCP/IP, routing, network protocols",
        },
        {
          code: "CS315",
          title: "Web Development",
          dept: "Computer Science",
          level: 300,
          credits: 3,
          instructor: "Dr. Martinez",
          days: ["Wed", "Fri"],
          start: "11:00",
          end: "12:15",
          location: "LAB-A",
          capacity: 28,
          enrolled: 24,
          description: "HTML, CSS, JavaScript, React",
        },
        {
          code: "CS420",
          title: "Cybersecurity",
          dept: "Computer Science",
          level: 400,
          credits: 3,
          instructor: "Prof. Wilson",
          days: ["Mon", "Wed"],
          start: "16:00",
          end: "17:15",
          location: "ENG-310",
          capacity: 25,
          enrolled: 19,
          description: "Cryptography, security protocols",
        },

        // Data Science
        {
          code: "DS201",
          title: "Introduction to Data Science",
          dept: "Data Science",
          level: 200,
          credits: 3,
          instructor: "Dr. Patel",
          days: ["Mon", "Wed"],
          start: "13:00",
          end: "14:15",
          location: "SCI-101",
          capacity: 35,
          enrolled: 28,
          description: "Data analysis, visualization basics",
        },
        {
          code: "DS305",
          title: "Machine Learning",
          dept: "Data Science",
          level: 300,
          credits: 4,
          instructor: "Prof. Chen",
          days: ["Tue", "Thu"],
          start: "09:00",
          end: "10:15",
          location: "SCI-201",
          capacity: 30,
          enrolled: 25,
          description: "Supervised and unsupervised learning",
        },
        {
          code: "DS310",
          title: "Statistics for Data Science",
          dept: "Data Science",
          level: 300,
          credits: 3,
          instructor: "Dr. Brown",
          days: ["Mon", "Wed", "Fri"],
          start: "10:00",
          end: "11:00",
          location: "SCI-105",
          capacity: 32,
          enrolled: 20,
          description: "Probability, hypothesis testing",
        },
        {
          code: "DS401",
          title: "Big Data Analytics",
          dept: "Data Science",
          level: 400,
          credits: 4,
          instructor: "Prof. Garcia",
          days: ["Tue", "Thu"],
          start: "14:00",
          end: "15:15",
          location: "SCI-301",
          capacity: 28,
          enrolled: 22,
          description: "Hadoop, Spark, distributed computing",
        },
        {
          code: "DS320",
          title: "Data Visualization",
          dept: "Data Science",
          level: 300,
          credits: 3,
          instructor: "Dr. Taylor",
          days: ["Wed", "Fri"],
          start: "13:00",
          end: "14:15",
          location: "LAB-B",
          capacity: 30,
          enrolled: 18,
          description: "Tableau, D3.js, visual storytelling",
        },
        {
          code: "DS415",
          title: "Deep Learning",
          dept: "Data Science",
          level: 400,
          credits: 4,
          instructor: "Prof. Kim",
          days: ["Mon", "Wed"],
          start: "15:00",
          end: "16:15",
          location: "SCI-401",
          capacity: 25,
          enrolled: 23,
          description: "Neural networks, CNNs, RNNs",
        },

        // Business Administration
        {
          code: "BUS101",
          title: "Principles of Management",
          dept: "Business",
          level: 100,
          credits: 3,
          instructor: "Prof. Anderson",
          days: ["Mon", "Wed"],
          start: "09:00",
          end: "10:15",
          location: "BUS-101",
          capacity: 45,
          enrolled: 38,
          description: "Management fundamentals",
        },
        {
          code: "BUS205",
          title: "Marketing Management",
          dept: "Business",
          level: 200,
          credits: 3,
          instructor: "Dr. White",
          days: ["Tue", "Thu"],
          start: "11:00",
          end: "12:15",
          location: "BUS-201",
          capacity: 40,
          enrolled: 35,
          description: "Marketing strategies and consumer behavior",
        },
        {
          code: "BUS301",
          title: "Financial Accounting",
          dept: "Business",
          level: 300,
          credits: 4,
          instructor: "Prof. Thomas",
          days: ["Mon", "Wed", "Fri"],
          start: "11:00",
          end: "12:00",
          location: "BUS-301",
          capacity: 38,
          enrolled: 32,
          description: "Financial statements, accounting principles",
        },
        {
          code: "BUS310",
          title: "Corporate Finance",
          dept: "Business",
          level: 300,
          credits: 3,
          instructor: "Dr. Moore",
          days: ["Tue", "Thu"],
          start: "14:00",
          end: "15:15",
          location: "BUS-205",
          capacity: 35,
          enrolled: 28,
          description: "Investment, capital structure, valuation",
        },
        {
          code: "BUS405",
          title: "Strategic Management",
          dept: "Business",
          level: 400,
          credits: 4,
          instructor: "Prof. Martin",
          days: ["Mon", "Wed"],
          start: "13:00",
          end: "14:15",
          location: "BUS-401",
          capacity: 30,
          enrolled: 25,
          description: "Business strategy, competitive advantage",
        },
        {
          code: "BUS315",
          title: "Organizational Behavior",
          dept: "Business",
          level: 300,
          credits: 3,
          instructor: "Dr. Jackson",
          days: ["Wed", "Fri"],
          start: "09:00",
          end: "10:15",
          location: "BUS-210",
          capacity: 40,
          enrolled: 30,
          description: "Team dynamics, leadership, motivation",
        },

        // Economics
        {
          code: "ECON101",
          title: "Microeconomics",
          dept: "Economics",
          level: 100,
          credits: 3,
          instructor: "Prof. Harris",
          days: ["Mon", "Wed"],
          start: "10:30",
          end: "11:45",
          location: "ECO-101",
          capacity: 42,
          enrolled: 36,
          description: "Supply, demand, market structures",
        },
        {
          code: "ECON102",
          title: "Macroeconomics",
          dept: "Economics",
          level: 100,
          credits: 3,
          instructor: "Dr. Clark",
          days: ["Tue", "Thu"],
          start: "09:00",
          end: "10:15",
          location: "ECO-102",
          capacity: 42,
          enrolled: 34,
          description: "GDP, inflation, monetary policy",
        },
        {
          code: "ECON305",
          title: "Econometrics",
          dept: "Economics",
          level: 300,
          credits: 4,
          instructor: "Prof. Lewis",
          days: ["Mon", "Wed", "Fri"],
          start: "14:00",
          end: "15:00",
          location: "ECO-301",
          capacity: 30,
          enrolled: 22,
          description: "Statistical methods for economics",
        },
        {
          code: "ECON401",
          title: "International Economics",
          dept: "Economics",
          level: 400,
          credits: 3,
          instructor: "Dr. Young",
          days: ["Tue", "Thu"],
          start: "13:00",
          end: "14:15",
          location: "ECO-401",
          capacity: 28,
          enrolled: 20,
          description: "Trade, exchange rates, globalization",
        },
        {
          code: "ECON320",
          title: "Financial Economics",
          dept: "Economics",
          level: 300,
          credits: 3,
          instructor: "Prof. Walker",
          days: ["Wed", "Fri"],
          start: "11:00",
          end: "12:15",
          location: "ECO-205",
          capacity: 32,
          enrolled: 26,
          description: "Asset pricing, risk management",
        },

        // Engineering
        {
          code: "ENG201",
          title: "Circuit Analysis",
          dept: "Engineering",
          level: 200,
          credits: 4,
          instructor: "Prof. Hall",
          days: ["Mon", "Wed", "Fri"],
          start: "09:00",
          end: "10:00",
          location: "LAB-C",
          capacity: 32,
          enrolled: 28,
          description: "Electrical circuits, Ohm's law, Kirchhoff",
        },
        {
          code: "ENG210",
          title: "Mechanics of Materials",
          dept: "Engineering",
          level: 200,
          credits: 3,
          instructor: "Dr. Allen",
          days: ["Tue", "Thu"],
          start: "10:30",
          end: "11:45",
          location: "ENG-105",
          capacity: 35,
          enrolled: 30,
          description: "Stress, strain, material properties",
        },
        {
          code: "ENG301",
          title: "Thermodynamics",
          dept: "Engineering",
          level: 300,
          credits: 4,
          instructor: "Prof. Scott",
          days: ["Mon", "Wed"],
          start: "11:00",
          end: "12:15",
          location: "ENG-301",
          capacity: 30,
          enrolled: 24,
          description: "Heat, work, energy systems",
        },
        {
          code: "ENG315",
          title: "Control Systems",
          dept: "Engineering",
          level: 300,
          credits: 3,
          instructor: "Dr. Green",
          days: ["Tue", "Thu"],
          start: "15:00",
          end: "16:15",
          location: "ENG-315",
          capacity: 28,
          enrolled: 22,
          description: "Feedback control, PID controllers",
        },
        {
          code: "ENG405",
          title: "Renewable Energy Systems",
          dept: "Engineering",
          level: 400,
          credits: 3,
          instructor: "Prof. Baker",
          days: ["Wed", "Fri"],
          start: "14:00",
          end: "15:15",
          location: "ENG-405",
          capacity: 25,
          enrolled: 18,
          description: "Solar, wind, sustainable energy",
        },
        {
          code: "ENG410",
          title: "Robotics",
          dept: "Engineering",
          level: 400,
          credits: 4,
          instructor: "Dr. Adams",
          days: ["Mon", "Wed"],
          start: "13:00",
          end: "14:15",
          location: "LAB-D",
          capacity: 24,
          enrolled: 20,
          description: "Robot kinematics, sensors, control",
        },
      ];
      localStorage.setItem(LS_KEYS.courses, JSON.stringify(courses));
    }

    // Initialize students array if not exists
    if (!localStorage.getItem(LS_KEYS.students)) {
      localStorage.setItem(LS_KEYS.students, JSON.stringify([]));
    }

    // Initialize announcements
    if (!localStorage.getItem(LS_KEYS.announcements)) {
      const announcements = [
        { id: 1, text: "Registration is open for Spring term. Deadline: Jan 15.", when: "Today" },
        { id: 2, text: "System maintenance on Sat 10pm–12am.", when: "This week" },
        { id: 3, text: "Advising appointments available via the Help page.", when: "This month" },
      ];
      localStorage.setItem(LS_KEYS.announcements, JSON.stringify(announcements));
    }

    // Initialize academic calendar
    if (!localStorage.getItem(LS_KEYS.calendar)) {
      const calendar = [
        { date: "2026-01-15", day: 15, month: "JAN", event: "Registration Deadline", type: "important" },
        { date: "2026-01-20", day: 20, month: "JAN", event: "Spring Semester Begins", type: "academic" },
        { date: "2026-01-26", day: 26, month: "JAN", event: "Republic Day Holiday", type: "holiday" },
        { date: "2026-02-10", day: 10, month: "FEB", event: "Mid-Semester Exams Begin", type: "academic" },
        { date: "2026-03-08", day: 8, month: "MAR", event: "Holi Holiday", type: "holiday" },
        { date: "2026-03-15", day: 15, month: "MAR", event: "Project Submission Deadline", type: "important" },
        { date: "2026-04-01", day: 1, month: "APR", event: "Spring Break Begins", type: "holiday" },
        { date: "2026-04-15", day: 15, month: "APR", event: "Final Exams Begin", type: "academic" },
      ];
      localStorage.setItem(LS_KEYS.calendar, JSON.stringify(calendar));
    }

    // Initialize library (empty by default, gets populated per user)
    if (!localStorage.getItem(LS_KEYS.library)) {
      localStorage.setItem(LS_KEYS.library, JSON.stringify({}));
    }

    // Initialize exam schedule (empty by default, gets populated per user)
    if (!localStorage.getItem(LS_KEYS.exams)) {
      localStorage.setItem(LS_KEYS.exams, JSON.stringify({}));
    }
  }

  function requireAuth() {
    if (!getCurrentUserId()) {
      window.location.replace("login.html");
      return false;
    }
    return true;
  }

  // ============ INDEX PAGE ============
  function initIndex() {
    nowYear();
    initializeData();
    if (getCurrentUserId()) {
      setTimeout(() => window.location.replace("home.html"), 600);
    }
  }

  // ============ SIGNUP PAGE ============
  function initSignup() {
    nowYear();
    initializeData();

    const form = $("#signupForm");
    const err = $("#signupError");
    const ok = $("#signupSuccess");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      hide(err);
      hide(ok);

      const fullName = $("#fullName").value.trim();
      const email = $("#email").value.trim();
      const studentId = $("#studentId").value.trim();
      const program = $("#program").value;
      const yearOfStudy = $("#yearOfStudy").value;
      const dob = $("#dob").value;
      const password = $("#password").value;
      const confirmPassword = $("#confirmPassword").value;
      const agreed = $("#agree").checked;

      if (!fullName || !email || !studentId || !program || !yearOfStudy || !dob || !password || !confirmPassword) {
        err.textContent = "Please fill out all required fields.";
        show(err);
        return;
      }
      if (password.length < 8) {
        err.textContent = "Password must be at least 8 characters.";
        show(err);
        return;
      }
      if (password !== confirmPassword) {
        err.textContent = "Passwords do not match.";
        show(err);
        return;
      }
      if (!agreed) {
        err.textContent = "You must agree to the Terms and Privacy Policy.";
        show(err);
        return;
      }

      // Check if student ID already exists
      const students = JSON.parse(localStorage.getItem(LS_KEYS.students) || "[]");
      if (students.find((s) => s.studentId === studentId)) {
        err.textContent = "Student ID already exists. Please use a different ID.";
        show(err);
        return;
      }

      // Create new student
      const newStudent = {
        studentId,
        fullName,
        email,
        program,
        yearOfStudy: Number(yearOfStudy),
        dob,
        password: encodePassword(password),
        registrations: [],
        grades: {},
        attendance: {},
        fees: {
          total: 50000,
          paid: 0,
          due: 50000,
          dueDate: "2026-02-01",
          breakdown: {
            tuition: 35000,
            lab: 5000,
            library: 2000,
            exam: 3000,
            other: 5000,
          },
        },
      };

      students.push(newStudent);
      localStorage.setItem(LS_KEYS.students, JSON.stringify(students));

      show(ok);
      ok.textContent = "Account created! Redirecting to login...";
      setTimeout(() => window.location.replace("login.html"), 900);
    });
  }

  // ============ LOGIN PAGE ============
  function initLogin() {
    nowYear();
    initializeData();

    const form = $("#loginForm");
    const err = $("#loginError");
    const forgot = $("#fakeForgot");

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      hide(err);

      const id = $("#loginStudentId").value.trim();
      const pw = $("#loginPassword").value;
      if (!id || !pw) return;

      const students = JSON.parse(localStorage.getItem(LS_KEYS.students) || "[]");
      const user = students.find((s) => s.studentId === id);

      if (!user) {
        err.textContent = "No account found with this Student ID.";
        show(err);
        return;
      }

      if (!verifyPassword(pw, user.password)) {
        err.textContent = "Incorrect password.";
        show(err);
        return;
      }

      setCurrentUserId(user.studentId);
      toast("Logged in successfully");
      setTimeout(() => window.location.replace("home.html"), 500);
    });

    forgot?.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Password reset is not available in this demo.");
    });
  }

  // ============ HOME PAGE ============
  function initHome() {
    if (!requireAuth()) return;
    initializeData();

    updateTopbar();

    // Logout
    $("#logoutBtn")?.addEventListener("click", () => {
      setCurrentUserId(null);
      window.location.replace("login.html");
    });

    // Sidebar navigation
    $$(".nav-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".nav-link").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const view = btn.getAttribute("data-view");
        switchView(view);
      });
    });

    // Quick jump chips
    $$("[data-view-jump]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const view = a.getAttribute("data-view-jump");
        document.querySelector(`.nav-link[data-view="${view}"]`)?.click();
      });
    });

    renderAnnouncements();
    renderUpcoming();
    populateDeptFilter();
    bindCatalogHandlers();
    renderCatalog();
    renderMyCourses();
    updateStats();
    renderSchedule();
    renderGrades();
    renderAttendance();
    renderFees();
    renderLibrary();
    renderExamSchedule();
    renderCalendar();
    initProfile();

    $("#printSchedule")?.addEventListener("click", () => window.print());

    switchView("overview");
  }

  function updateTopbar() {
    const user = getCurrentUser();
    if (user) {
      $("#userName").textContent = user.fullName;
      $("#userId").textContent = user.studentId;
      $("#welcomeName").textContent = user.fullName;
      $("#userAvatar").style.background = avatarGradient(user.fullName);
    }
  }

  function switchView(viewName) {
    $$(".view").forEach((v) => hide(v));
    const v = document.getElementById(`view-${viewName}`);
    if (v) show(v);

    // Refresh data for specific views
    if (viewName === "catalog") renderCatalog();
    if (viewName === "mycourses") renderMyCourses();
    if (viewName === "schedule") renderSchedule();
    if (viewName === "grades") renderGrades();
    if (viewName === "attendance") renderAttendance();
    if (viewName === "fees") renderFees();
    if (viewName === "library") renderLibrary();
    if (viewName === "exams") renderExamSchedule();
  }

  // Announcements
  function renderAnnouncements() {
    const anns = JSON.parse(localStorage.getItem(LS_KEYS.announcements) || "[]");
    const ul = $("#announcements");
    if (!ul) return;
    ul.innerHTML = "";
    anns.forEach((a) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${a.text}</strong><div class="muted tiny">${a.when}</div>`;
      ul.appendChild(li);
    });
  }

  function renderUpcoming() {
    const cal = JSON.parse(localStorage.getItem(LS_KEYS.calendar) || "[]");
    const ul = $("#upcoming");
    if (!ul) return;
    ul.innerHTML = "";
    const upcoming = cal.slice(0, 3);
    if (upcoming.length === 0) {
      ul.innerHTML = "<li>No upcoming deadlines. Keep learning! 🎓</li>";
    } else {
      upcoming.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.event} - ${item.month} ${item.day}`;
        ul.appendChild(li);
      });
    }
  }

  // Course Catalog
  function populateDeptFilter() {
    const courses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const sel = $("#filterDept");
    if (!sel) return;
    const depts = [...new Set(courses.map((c) => c.dept))].sort();
    sel.innerHTML =
      '<option value="">All Departments</option>' +
      depts.map((d) => `<option value="${d}">${d}</option>`).join("");
  }

  function bindCatalogHandlers() {
    ["search", "filterDept", "filterLevel", "filterDay"].forEach((id) => {
      document.getElementById(id)?.addEventListener(
        "input",
        debounce(() => {
          renderCatalog();
        }, 120)
      );
    });
  }

  function renderCatalog() {
    const list = $("#catalogList");
    const empty = $("#catalogEmpty");
    if (!list) return;

    const search = ($("#search")?.value || "").toLowerCase();
    const dept = $("#filterDept")?.value || "";
    const level = $("#filterLevel")?.value || "";
    const day = $("#filterDay")?.value || "";

    const user = getCurrentUser();
    const myCodes = new Set(user?.registrations || []);

    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const courses = allCourses.filter((c) => {
      const matchSearch =
        !search ||
        c.code.toLowerCase().includes(search) ||
        c.title.toLowerCase().includes(search) ||
        (c.instructor || "").toLowerCase().includes(search);
      const matchDept = !dept || c.dept === dept;
      const matchLevel = !level || String(c.level) === level;
      const matchDay = !day || c.days.includes(day);
      return matchSearch && matchDept && matchLevel && matchDay;
    });

    list.innerHTML = "";
    if (!courses.length) {
      show(empty);
      return;
    }
    hide(empty);

    courses.forEach((c) => {
      const card = document.createElement("div");
      card.className = "course-card";

      const seatsLeft = c.capacity - c.enrolled;
      const seatBadge = seatsLeft > 10 ? "success" : seatsLeft > 0 ? "warn" : "danger";
      const seatText = seatsLeft > 0 ? `${seatsLeft} seats left` : "Full";
      const registered = myCodes.has(c.code);

      card.innerHTML = `
        <div class="course-header">
          <div>
            <strong>${c.code}</strong> · ${c.title}
            <div class="muted tiny">${c.dept}${c.level} • ${c.instructor} • ${c.location}</div>
            <div class="muted tiny">${c.days.join(", ")} • ${c.start}–${c.end} • ${c.credits} credits</div>
            <div class="muted tiny">${c.description}</div>
          </div>
          <div>
            <span class="badge ${seatBadge}">${seatText}</span>
          </div>
        </div>
        <div class="flex-between">
          <div class="muted tiny">Capacity: ${c.capacity} • Enrolled: ${c.enrolled}</div>
        </div>
      `;

      const btn = document.createElement("button");
      btn.className = "btn btn-primary small";
      btn.textContent = registered ? "Registered" : "Register";
      btn.disabled = registered || seatsLeft <= 0;
      btn.addEventListener("click", () => registerCourse(c.code));
      card.appendChild(btn);

      list.appendChild(card);
    });
  }

  function registerCourse(code) {
    const user = getCurrentUser();
    if (!user) return;

    // Check if already registered
    if (user.registrations.includes(code)) {
      toast("Already registered for this course");
      return;
    }

    // Check credit limit
    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const registeredCourses = allCourses.filter((c) => user.registrations.includes(c.code));
    const currentCredits = registeredCourses.reduce((sum, c) => sum + c.credits, 0);
    const newCourse = allCourses.find((c) => c.code === code);
    if (currentCredits + newCourse.credits > 21) {
      toast("Cannot exceed 21 credits per term");
      return;
    }

    // Check seat availability
    if (newCourse.enrolled >= newCourse.capacity) {
      toast("Course is full");
      return;
    }

    // Register
    user.registrations.push(code);
    newCourse.enrolled += 1;

    // Initialize attendance for this course
    user.attendance[code] = { attended: 0, total: 0 };

    updateCurrentUser(user);
    const courses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
    const idx = courses.findIndex((c) => c.code === code);
    courses[idx] = newCourse;
    localStorage.setItem(LS_KEYS.courses, JSON.stringify(courses));

    toast(`Registered for ${code}`);
    renderCatalog();
    renderMyCourses();
    renderSchedule();
    updateStats();
  }

  function dropCourse(code) {
    const user = getCurrentUser();
    if (!user) return;

    user.registrations = user.registrations.filter((c) => c !== code);
    delete user.attendance[code];
    delete user.grades[code];

    const courses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
    const course = courses.find((c) => c.code === code);
    if (course) course.enrolled -= 1;
    localStorage.setItem(LS_KEYS.courses, JSON.stringify(courses));

    updateCurrentUser(user);
    toast(`Dropped ${code}`);
    renderCatalog();
    renderMyCourses();
    renderSchedule();
    updateStats();
  }

  // My Courses
  function renderMyCourses() {
    const container = $("#myCoursesList");
    const empty = $("#myCoursesEmpty");
    if (!container) return;

    const user = getCurrentUser();
    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const courses = allCourses.filter((c) => (user?.registrations || []).includes(c.code));

    container.innerHTML = "";
    if (!courses.length) {
      show(empty);
      return;
    }
    hide(empty);

    courses.forEach((c) => {
      const card = document.createElement("div");
      card.className = "course-card";
      card.innerHTML = `
        <div class="course-header">
          <div>
            <strong>${c.code}</strong> · ${c.title}
            <div class="muted tiny">${c.days.join(", ")} • ${c.start}–${c.end} • ${c.credits} credits</div>
          </div>
          <span class="badge">Instructor: ${c.instructor}</span>
        </div>
      `;
      const btn = document.createElement("button");
      btn.className = "btn btn-outline small";
      btn.textContent = "Drop";
      btn.addEventListener("click", () => dropCourse(c.code));
      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  // Stats
  function updateStats() {
    const user = getCurrentUser();
    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const myCourses = user ? allCourses.filter((c) => user.registrations.includes(c.code)) : [];
    const credits = myCourses.reduce((s, c) => s + c.credits, 0);

    // Calculate CGPA from grades
    let totalPoints = 0;
    let totalCredits = 0;
    if (user && user.grades) {
      Object.entries(user.grades).forEach(([code, gradeData]) => {
        totalPoints += gradeData.points * gradeData.credits;
        totalCredits += gradeData.credits;
      });
    }
    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";

    // Calculate average attendance
    let totalAtt = 0;
    let count = 0;
    if (user && user.attendance) {
      Object.values(user.attendance).forEach((att) => {
        if (att.total > 0) {
          totalAtt += (att.attended / att.total) * 100;
          count++;
        }
      });
    }
    const avgAttendance = count > 0 ? Math.round(totalAtt / count) : 0;

    $("#statCourses").textContent = String(myCourses.length);
    $("#statCredits").textContent = String(credits);
    $("#statCGPA").textContent = cgpa;
    $("#statAttendance").textContent = `${avgAttendance}%`;
  }

  // Schedule
  function renderSchedule() {
    const grid = $("#scheduleGrid");
    if (!grid) return;

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    const hours = Array.from({ length: 10 }, (_, i) => 8 + i);

    const user = getCurrentUser();
    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses) || "[]");
    const my = user ? allCourses.filter((c) => user.registrations.includes(c.code)) : [];

    const toMinutes = (hhmm) => {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    };

    grid.innerHTML = "";
    grid.appendChild(cell("Time", "head"));
    days.forEach((d) => grid.appendChild(cell(d, "head")));

    hours.forEach((h) => {
      const label = `${String(h).padStart(2, "0")}:00`;
      grid.appendChild(cell(label, "time"));
      days.forEach((d) => {
        const c = document.createElement("div");
        c.className = "cell";
        my.filter((course) => course.days.includes(d)).forEach((course) => {
          const s = toMinutes(course.start);
          const e = toMinutes(course.end);
          const blockStart = h * 60;
          const blockEnd = (h + 1) * 60;
          if (!(e <= blockStart || s >= blockEnd)) {
            const evt = document.createElement("div");
            evt.className = "event";
            evt.innerHTML = `<strong>${course.code}</strong> <span class="muted tiny">(${course.start}–${course.end})</span><div class="tiny">${course.location}</div>`;
            c.appendChild(evt);
          }
        });
        grid.appendChild(c);
      });
    });
  }

  function cell(text, cls = "") {
    const c = document.createElement("div");
    c.className = `cell ${cls}`.trim();
    c.textContent = text;
    return c;
  }

  // Grades
  function renderGrades() {
    const user = getCurrentUser();
    if (!user) return;

    // Seed some sample grades if none exist
    if (Object.keys(user.grades).length === 0 && user.registrations.length > 0) {
      const sampleGrades = {
        A: 9, "A-": 8, "B+": 7, B: 6, "B-": 5, "C+": 4, C: 3,
      };
      const gradeKeys = Object.keys(sampleGrades);
      
      user.registrations.slice(0, Math.min(3, user.registrations.length)).forEach((code) => {
        const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
        const course = allCourses.find((c) => c.code === code);
        const randomGrade = gradeKeys[Math.floor(Math.random() * gradeKeys.length)];
        user.grades[code] = {
          grade: randomGrade,
          points: sampleGrades[randomGrade],
          credits: course.credits,
        };
      });
      updateCurrentUser(user);
    }

    // Calculate CGPA and SGPA
    let totalPoints = 0;
    let totalCredits = 0;
    Object.values(user.grades).forEach((g) => {
      totalPoints += g.points * g.credits;
      totalCredits += g.credits;
    });
    const cgpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
    const sgpa = cgpa; // For simplicity, same as CGPA in this demo

    $("#cgpaValue").textContent = cgpa;
    $("#sgpaValue").textContent = sgpa;
    $("#creditsCompleted").textContent = totalCredits;

    // Render grades table
    const table = $("#gradesTable");
    if (!table) return;

    if (Object.keys(user.grades).length === 0) {
      table.innerHTML = '<div class="muted small">No grades available yet.</div>';
      return;
    }

    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
    let html = `
      <table>
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Title</th>
            <th>Credits</th>
            <th>Grade</th>
            <th>Grade Points</th>
          </tr>
        </thead>
        <tbody>
    `;

    Object.entries(user.grades).forEach(([code, gradeData]) => {
      const course = allCourses.find((c) => c.code === code);
      html += `
        <tr>
          <td>${code}</td>
          <td>${course ? course.title : "N/A"}</td>
          <td>${gradeData.credits}</td>
          <td><strong>${gradeData.grade}</strong></td>
          <td>${gradeData.points}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
    `;
    table.innerHTML = html;
  }

  // Attendance
  function renderAttendance() {
    const container = $("#attendanceList");
    if (!container) return;

    const user = getCurrentUser();
    if (!user) return;

    // Seed attendance data if empty
    if (user.registrations.length > 0) {
      user.registrations.forEach((code) => {
        if (!user.attendance[code]) {
          const total = 25 + Math.floor(Math.random() * 10);
          const attended = Math.floor(total * (0.7 + Math.random() * 0.25));
          user.attendance[code] = { attended, total };
        }
      });
      updateCurrentUser(user);
    }

    if (Object.keys(user.attendance).length === 0) {
      container.innerHTML = '<div class="muted small">No attendance data available.</div>';
      return;
    }

    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
    container.innerHTML = "";

    Object.entries(user.attendance).forEach(([code, att]) => {
      const course = allCourses.find((c) => c.code === code);
      const percentage = att.total > 0 ? Math.round((att.attended / att.total) * 100) : 0;
      const barClass = percentage >= 75 ? "good" : percentage >= 60 ? "warning" : "danger";

      const item = document.createElement("div");
      item.className = "attendance-item";
      item.innerHTML = `
        <div class="attendance-header">
          <div>
            <strong>${code}</strong> - ${course ? course.title : "Unknown"}
          </div>
          <div><strong>${percentage}%</strong></div>
        </div>
        <div class="attendance-bar-container">
          <div class="attendance-bar ${barClass}" style="width: ${percentage}%"></div>
        </div>
        <div class="attendance-stats">
          <span class="muted tiny">Attended: ${att.attended}</span>
          <span class="muted tiny">Total: ${att.total}</span>
        </div>
      `;
      container.appendChild(item);
    });
  }

  // Fees
  function renderFees() {
    const user = getCurrentUser();
    if (!user || !user.fees) return;

    $("#feesTotal").textContent = user.fees.total.toLocaleString();
    $("#feesPaid").textContent = user.fees.paid.toLocaleString();
    $("#feesDue").textContent = user.fees.due.toLocaleString();

    const breakdown = $("#feeBreakdown");
    if (!breakdown) return;

    let html = '<div class="fee-details">';
    Object.entries(user.fees.breakdown).forEach(([key, value]) => {
      html += `
        <div class="fee-row">
          <span>${key.charAt(0).toUpperCase() + key.slice(1)} Fee</span>
          <span>₹${value.toLocaleString()}</span>
        </div>
      `;
    });
    html += `
      <div class="fee-row">
        <span><strong>Total</strong></span>
        <span><strong>₹${user.fees.total.toLocaleString()}</strong></span>
      </div>
    `;
    html += '</div>';
    html += `<div class="muted small mt-sm">Payment due by: ${user.fees.dueDate}</div>`;
    breakdown.innerHTML = html;
  }

  // Library
  function renderLibrary() {
    const container = $("#libraryBooks");
    const empty = $("#libraryEmpty");
    if (!container) return;

    const user = getCurrentUser();
    if (!user) return;

    // Seed library data
    const libraryData = JSON.parse(localStorage.getItem(LS_KEYS.library));
    if (!libraryData[user.studentId]) {
      libraryData[user.studentId] = [
        {
          title: "Introduction to Algorithms",
          author: "Cormen, Leiserson, Rivest, Stein",
          issueDate: "2026-01-05",
          dueDate: "2026-02-05",
          status: "issued",
        },
        {
          title: "Clean Code",
          author: "Robert C. Martin",
          issueDate: "2025-12-20",
          dueDate: "2026-01-20",
          status: "overdue",
        },
      ];
      localStorage.setItem(LS_KEYS.library, JSON.stringify(libraryData));
    }

    const books = libraryData[user.studentId] || [];
    container.innerHTML = "";

    if (books.length === 0) {
      show(empty);
      return;
    }
    hide(empty);

    books.forEach((book) => {
      const card = document.createElement("div");
      card.className = "book-card";

      const statusClass = book.status === "overdue" ? "overdue" : book.status === "due-soon" ? "due-soon" : "";
      const statusText = book.status === "overdue" ? "Overdue" : "Issued";

      card.innerHTML = `
        <div class="book-header">
          <strong>${book.title}</strong>
          <span class="book-status ${statusClass}">${statusText}</span>
        </div>
        <div class="muted tiny">by ${book.author}</div>
        <div class="muted tiny mt-xs">Issue Date: ${book.issueDate} | Due: ${book.dueDate}</div>
      `;
      container.appendChild(card);
    });
  }

  // Exam Schedule
  function renderExamSchedule() {
    const container = $("#examSchedule");
    if (!container) return;

    const user = getCurrentUser();
    if (!user) return;

    // Seed exam schedule
    const examData = JSON.parse(localStorage.getItem(LS_KEYS.exams));
    if (!examData[user.studentId] && user.registrations.length > 0) {
      examData[user.studentId] = user.registrations.map((code, idx) => ({
        course: code,
        date: `2026-04-${15 + idx}`,
        time: "09:00-11:00",
        venue: `Hall ${String.fromCharCode(65 + idx)}`,
      }));
      localStorage.setItem(LS_KEYS.exams, JSON.stringify(examData));
    }

    const exams = examData[user.studentId] || [];
    if (exams.length === 0) {
      container.innerHTML = '<div class="muted small">No upcoming exams scheduled.</div>';
      return;
    }

    const allCourses = JSON.parse(localStorage.getItem(LS_KEYS.courses));
    let html = `
      <table>
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Title</th>
            <th>Date</th>
            <th>Time</th>
            <th>Venue</th>
          </tr>
        </thead>
        <tbody>
    `;

    exams.forEach((exam) => {
      const course = allCourses.find((c) => c.code === exam.course);
      html += `
        <tr>
          <td><strong>${exam.course}</strong></td>
          <td>${course ? course.title : "N/A"}</td>
          <td>${exam.date}</td>
          <td>${exam.time}</td>
          <td>${exam.venue}</td>
        </tr>
      `;
    });

    html += `
        </tbody>
      </table>
    `;
    container.innerHTML = html;
  }

  // Academic Calendar
  function renderCalendar() {
    const container = $("#calendarGrid");
    if (!container) return;

    const calendar = JSON.parse(localStorage.getItem(LS_KEYS.calendar) || "[]");
    container.innerHTML = "";

    calendar.forEach((item) => {
      const card = document.createElement("div");
      card.className = "calendar-item";
      card.innerHTML = `
        <div class="calendar-date">
          <div class="calendar-day">${item.day}</div>
          <div class="calendar-month">${item.month}</div>
        </div>
        <div class="calendar-event">
          <strong>${item.event}</strong>
          <div>
            <span class="event-type ${item.type}">${item.type}</span>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Profile
  function initProfile() {
    const user = getCurrentUser();
    if (!user) return;

    $("#pfFullName").value = user.fullName || "";
    $("#pfEmail").value = user.email || "";
    $("#pfProgram").value = user.program || "";
    $("#pfYear").value = String(user.yearOfStudy || "1");

    $("#profileForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const updates = {
        fullName: $("#pfFullName").value.trim(),
        email: $("#pfEmail").value.trim(),
        program: $("#pfProgram").value.trim(),
        yearOfStudy: Number($("#pfYear").value),
      };
      updateCurrentUser(updates);
      updateTopbar();
      const badge = $("#profileSaved");
      badge.classList.remove("hidden");
      setTimeout(() => badge.classList.add("hidden"), 1200);
      toast("Profile updated");
    });

    $("#passwordForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const currentPass = $("#currentPass").value;
      const newPass = $("#newPass").value;
      const confirmPass = $("#confirmNewPass").value;
      const msg = $("#passwordMsg");

      if (!verifyPassword(currentPass, user.password)) {
        msg.textContent = "Current password is incorrect.";
        return;
      }
      if (newPass.length < 8) {
        msg.textContent = "New password must be at least 8 characters.";
        return;
      }
      if (newPass !== confirmPass) {
        msg.textContent = "Passwords do not match.";
        return;
      }

      updateCurrentUser({ password: encodePassword(newPass) });
      msg.textContent = "Password updated successfully!";
      $("#currentPass").value = "";
      $("#newPass").value = "";
      $("#confirmNewPass").value = "";
      toast("Password changed");
    });
  }

  // Helpers
  function debounce(fn, ms = 150) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), ms);
    };
  }

  function avatarGradient(name = "User") {
    let h1 = 0,
      h2 = 180;
    for (let i = 0; i < name.length; i++) h1 = (h1 + name.charCodeAt(i) * 13) % 360;
    h2 = (h1 + 180) % 360;
    return `linear-gradient(135deg, hsl(${h1} 70% 55%), hsl(${h2} 70% 55%))`;
  }

  // Page init
  document.addEventListener("DOMContentLoaded", () => {
    if (PAGE === "index") initIndex();
    if (PAGE === "login") initLogin();
    if (PAGE === "signup") initSignup();
    if (PAGE === "home") initHome();
  });
})();
