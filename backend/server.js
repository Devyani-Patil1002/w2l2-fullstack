
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const { createClient } = require("redis");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Redis connection
const redisClient = createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379"
});

redisClient.on("error", (error) => {
    console.log("Redis Error:", error.message);
});

// MongoDB Task Model
const Task = mongoose.model("Task", new mongoose.Schema({
    name: String
}));

// Home route
app.get("/", (req, res) => {
    res.send("Backend Server is Running!");
});

// Health route
app.get("/api/health", (req, res) => {
    res.json({ status: "Backend is healthy" });
});

// Get tasks
app.get("/api/tasks", async (req, res) => {
    try {
        const cachedTasks = await redisClient.get("tasks");

        if (cachedTasks) {
            return res.json(JSON.parse(cachedTasks));
        }

        const tasks = await Task.find();

        await redisClient.setEx(
            "tasks",
            60,
            JSON.stringify(tasks)
        );

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add task
app.post("/api/tasks", async (req, res) => {
    try {
        const task = await Task.create({
            name: req.body.name
        });

        await redisClient.del("tasks");

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start application
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");

        await redisClient.connect();
        console.log("Redis Connected Successfully");

        app.listen(process.env.PORT || 5000, () => {
            console.log("Server running on port 5000");
        });
    } catch (error) {
        console.log("Connection Error:", error.message);
        process.exit(1);
    }
}

startServer();
