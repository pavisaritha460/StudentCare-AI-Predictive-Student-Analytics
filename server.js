const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Atlas connected successfully");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});
app.get("/api/test", (req, res) => {
    res.json({
        message: "Student Dropout Prediction API is working"
    });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});