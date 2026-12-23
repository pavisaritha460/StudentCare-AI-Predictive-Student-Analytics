const { predictStudent } = require("./model");
const student = {
    attendance: 75,
    gpa: 7.5,
    backlogs: 1,
    assignmentCompletion: 78,
    participation: 80
};
const result = predictStudent(student);
console.log("Prediction:", result);