const { RandomForestClassifier } = require("ml-random-forest");
const trainingData = [
    [95, 9.0, 0, 95, 95],
    [90, 8.5, 0, 90, 90],
    [85, 8.0, 1, 85, 85],
    [80, 7.5, 1, 80, 80],
    [75, 7.0, 1, 75, 75],
    [70, 6.5, 2, 70, 70],
    [65, 6.0, 2, 65, 60],
    [60, 5.5, 3, 60, 55],
    [55, 5.0, 4, 50, 45],
    [50, 4.5, 5, 45, 40],
    [45, 4.0, 6, 40, 35],
    [40, 3.5, 7, 30, 25]
];
const trainingLabels = [
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1
];
const model = new RandomForestClassifier({
    nEstimators: 50
});
model.train(trainingData, trainingLabels);
function calculateRiskScore(student) {
    const attendanceRisk = 100 - student.attendance;
    const gpaRisk = ((10 - student.gpa) / 10) * 100;
    const backlogRisk = Math.min(student.backlogs * 10, 100);
    const assignmentRisk = 100 - student.assignmentCompletion;
    const participationRisk = 100 - student.participation;
    const score =
        (attendanceRisk * 0.30) +
        (gpaRisk * 0.25) +
        (backlogRisk * 0.20) +
        (assignmentRisk * 0.15) +
        (participationRisk * 0.10);
    return Math.round(score);
}
function predictStudent(student) {
    const input = [[
        student.attendance,
        student.gpa,
        student.backlogs,
        student.assignmentCompletion,
        student.participation
    ]];
    const prediction = model.predict(input);
    const riskScore = calculateRiskScore(student);
    let dropoutProbability = riskScore;
    if (prediction[0] === 1 && dropoutProbability < 50) {
        dropoutProbability = 50;
    }
    if (prediction[0] === 0 && dropoutProbability > 49) {
        dropoutProbability = 49;
    }
    let riskLevel;
    if (dropoutProbability < 35) {
        riskLevel = "Low";
    } else if (dropoutProbability < 65) {
        riskLevel = "Medium";
    } else {
        riskLevel = "High";
    }
    return {
        prediction: prediction[0],
        dropoutProbability: dropoutProbability,
        riskLevel: riskLevel
    };
}
module.exports = {
    predictStudent
};