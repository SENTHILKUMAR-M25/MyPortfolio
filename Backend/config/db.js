// config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Drop stale unique index on the old `id` field
    try {
      await mongoose.connection.db.collection("projects").dropIndex("id_1");
      console.log("✅ Dropped stale id_1 index");
    } catch {
      // Index may not exist — that's fine
    }
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;