const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    attendance: {
        type: Number,
        required: true
    },
    gpa: {
        type: Number,
        required: true
    },
    backlogs: {
        type: Number,
        required: true
    },
    assignmentCompletion: {
        type: Number,
        required: true
    },
    participation: {
        type: Number,
        required: true
    },
    dropoutProbability: {
        type: Number,
        default: 0
    },
    riskLevel: {
        type: String,
        default: "Not Predicted"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model("Student", studentSchema);