
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGO_URI);

async function startServer() {
  try {
    await client.connect();

    const db = client.db("taskflow");

    await db.command({ ping: 1 });

    app.locals.db = db;

    console.log("MongoDB connected successfully!");

    app.get("/", (req, res) => {
      res.send("TaskFlow Backend is Running!");
    });

    // Task API routes
    app.use("/api/tasks", require("./taskRoutes"));

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server error:", error.message);
  }
}

startServer();
