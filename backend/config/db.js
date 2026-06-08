const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // 3. DATABASE (Atlas Connection)
    // Support either MONGODB_URI or MONGO_URI
    const dbUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    const conn = await mongoose.connect(dbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("🚀 Anti-Gravity DB Connected: Atlas is Live");
  } catch (error) {
    console.error("❌ DB Connection Failed:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
