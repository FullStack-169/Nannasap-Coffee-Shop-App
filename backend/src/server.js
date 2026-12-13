
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Health Check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "campus-coffee-queue-api"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Backend Server is running on port ${PORT}`);
});
