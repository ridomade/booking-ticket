// Import Express to create the web server
const express = require("express");
const pool = require("./config/dbConnection");
// Load environment variables from .env file
require("dotenv").config();

const cors = require("cors");

const app = express();
app.use("/api/auth", require("./routes/authRoute"));
// Enable CORS for all domains (you can restrict it to specific domains if needed)
app.use(
    cors({
        origin: "*", // Allow all domains (replace with specific origins if needed)
        methods: ["GET", "POST", "PUT", "DELETE"], // Allowed HTTP methods
        allowedHeaders: ["Content-Type", "Authorization"], // Allowed headers in requests
    })
);

// Middleware to parse incoming JSON requests
app.use(express.json());

const port = process.env.PORT; // Use the PORT from environment variables or default to 3000
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
