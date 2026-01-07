const { MongoClient } = require("mongodb");
const uri = process.env.MONGODB_URI;

let client;
let db;

async function connect() {
  if (db) return db;
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
  await client.connect();
  db = client.db("edureg");
  await ensureIndexes(db);
  return db;
}

async function ensureIndexes(db) {
  await db
    .collection("students")
    .createIndex({ studentId: 1 }, { unique: true });
  await db.collection("courses").createIndex({ code: 1 }, { unique: true });
}

module.exports = { connect };
