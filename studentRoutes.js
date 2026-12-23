const express = require("express");
const Student = require("../models/Student");
const { predictStudent } = require("../ml/model");
const router = express.Router();
router.post("/", async (req, res) => {
    try {
        console.log(
            "Received student data:",
            req.body
        );
        const result =
            predictStudent(req.body);
        const student = new Student({
            studentId: req.body.studentId,
            name: req.body.name,
            attendance: req.body.attendance,
            gpa: req.body.gpa,
            backlogs: req.body.backlogs,
            assignmentCompletion:
                req.body.assignmentCompletion,
            participation:
                req.body.participation,
            dropoutProbability:
                result.dropoutProbability,
            riskLevel:
                result.riskLevel
        });
        const savedStudent =
            await student.save();
        res.status(201).json({
            message:
                "Student added successfully",
            student:
                savedStudent
        });
    } catch (error) {
        console.log(
            "Student save error:",
            error
        );
        res.status(500).json({
            message:
                error.message
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const students =
            await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({
            message:
                error.message
        });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const deletedStudent =
            await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        console.log("Delete error:", error);
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;