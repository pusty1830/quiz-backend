const express = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/quiz.controller');

const router = express.Router();

router.post('/', body('title').isString().isLength({ min: 3 }).withMessage('Title must contain at least 3 characters'), controller.createQuiz);
router.get('/', controller.listQuizzes);

router.post('/:quizId/questions',
  param('quizId').isMongoId(),
  body('text').isString().isLength({ min: 1 }).withMessage('Question text is required'),
  body('type').optional().isIn(['single', 'multiple', 'text']),
  body('options').custom((opts, { req }) => {
    const type = req.body.type || 'single';
    if (type === 'text') {
      if (!Array.isArray(opts)) return true;
      if (opts.length > 0 && typeof opts[0].text === 'string' && opts[0].text.length > 300) {
        throw new Error('Text-answer exceeds 300 characters');
      }
      return true;
    }

    if (!Array.isArray(opts) || opts.length < 2) throw new Error('Options must be an array with at least 2 items');

    const correctCount = opts.filter(o => o.isCorrect).length;
    if (type === 'single' && correctCount !== 1) throw new Error('Single choice must have exactly one correct option');
    if (type === 'multiple' && correctCount < 1) throw new Error('Multiple choice must have at least one correct option');
    return true;
  }),
  controller.addQuestion
);

router.get('/:quizId/questions', param('quizId').isMongoId(), controller.getQuestions);
router.post('/:quizId/submit', param('quizId').isMongoId(), body('answers').isArray(), controller.submitQuiz);

module.exports = router;