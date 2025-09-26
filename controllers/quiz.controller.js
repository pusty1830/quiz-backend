const { validationResult } = require('express-validator');
const quizService = require('../services/quiz.service');

async function createQuiz(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title } = req.body;
    const quiz = await quizService.createQuiz(title);
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
}

async function listQuizzes(req, res, next) {
  try {
    const quizzes = await quizService.listQuizzes();
    res.json(quizzes);
  } catch (err) {
    next(err);
  }
}

async function addQuestion(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { quizId } = req.params;
    const questionData = req.body;
    const added = await quizService.addQuestion(quizId, questionData);
    res.status(201).json(added);
  } catch (err) {
    next(err);
  }
}

async function getQuestions(req, res, next) {
  try {
    const { quizId } = req.params;
    const questions = await quizService.getQuestionsForQuiz(quizId);
    res.json(questions);
  } catch (err) {
    next(err);
  }
}

async function submitQuiz(req, res, next) {
  try {
    const { quizId } = req.params;
    const answers = req.body.answers || [];
    const result = await quizService.gradeQuiz(quizId, answers);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { createQuiz, addQuestion, getQuestions, submitQuiz, listQuizzes };