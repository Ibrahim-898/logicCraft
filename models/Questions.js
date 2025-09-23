const  mongoose = require("mongoose");
const questionSchema = new mongoose.Schema({
  questionText: String,
  options: [String],
  correctAnswer: String,
  category: { type: String, default: "Math" }, // fixed as Math
  topic: { type: String, required: true } // e.g., Number Theory, Geometry
});
module.exports = mongoose.model('Question', questionSchema);