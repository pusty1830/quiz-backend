const Quiz = require("../models/Quiz");
const Question = require("../models/Question");

async function createQuiz(title) {
  const quiz = new Quiz({ title });
  return quiz.save();
}

async function listQuizzes() {
  return Quiz.find().select("title createdAt").lean();
}

async function addQuestion(quizId, questionData) {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) throw { status: 404, message: "Quiz not found" };

  const q = new Question({
    quiz: quizId,
    text: questionData.text,
    type: questionData.type || "single",
    options: questionData.options || [],
  });

  return q.save();
}

async function getQuestionsForQuiz(quizId) {
  const questions = await Question.find({ quiz: quizId }).lean();
  const safe = questions.map((q) => {
    const sanitized = { ...q };
    if (sanitized.options) {
      sanitized.options = sanitized.options.map((opt) => ({
        _id: opt._id,
        text: opt.text,
      }));
    }
    return sanitized;
  });
  return safe;
}

async function gradeQuiz(quizId, answers = []) {
  const questions = await Question.find({ quiz: quizId });

  const questionMap = new Map(questions.map((q) => [String(q._id), q]));

  let score = 0;
  let total = questions.length;

  for (const ans of answers) {
    const q = questionMap.get(String(ans.questionId));
    if (!q) continue;

    if (q.type === "text") {
      const correctText =
        q.options && q.options[0] && q.options[0].text
          ? q.options[0].text.trim().toLowerCase()
          : "";
      const submitted = (ans.text || "").trim().toLowerCase();
      if (correctText && submitted && correctText === submitted) score += 1;
    } else {
      const correctOptionIds = q.options
        .filter((o) => o.isCorrect)
        .map((o) => String(o._id));
      const selected = (ans.selectedOptionIds || []).map((x) => String(x));

      if (q.type === "single") {
        if (selected.length === 1 && correctOptionIds.includes(selected[0]))
          score += 1;
      } else if (q.type === "multiple") {
        const setA = new Set(correctOptionIds);
        const setB = new Set(selected);
        if (setA.size === setB.size && [...setA].every((x) => setB.has(x)))
          score += 1;
      }
    }
  }

  return { score, total };
}

module.exports = {
  createQuiz,
  listQuizzes,
  addQuestion,
  getQuestionsForQuiz,
  gradeQuiz,
};
