const { gradeQuiz } = require('../services/quiz.service');
const Question = require('../models/Question');

jest.mock('../models/Question');

describe('gradeQuiz', () => {
  afterEach(() => jest.resetAllMocks());

  it('grades single choice correctly', async () => {
    const q = { _id: 'q1', type: 'single', options: [{ _id: 'o1', isCorrect: false }, { _id: 'o2', isCorrect: true }] };
    Question.find.mockResolvedValue([q]);

    const result = await gradeQuiz('anyQuiz', [{ questionId: 'q1', selectedOptionIds: ['o2'] }]);
    expect(result.score).toBe(1);
    expect(result.total).toBe(1);
  });

  it('grades multiple choice only if exact match', async () => {
    const q = { _id: 'q2', type: 'multiple', options: [{ _id: 'a', isCorrect: true }, { _id: 'b', isCorrect: true }, { _id: 'c', isCorrect: false }] };
    Question.find.mockResolvedValue([q]);

    let r = await gradeQuiz('any', [{ questionId: 'q2', selectedOptionIds: ['a'] }]);
    expect(r.score).toBe(0);

    r = await gradeQuiz('any', [{ questionId: 'q2', selectedOptionIds: ['a', 'b'] }]);
    expect(r.score).toBe(1);
  });

  it('grades text questions by exact text match (case-insensitive)', async () => {
    const q = { _id: 'q3', type: 'text', options: [{ text: 'Node.js' }] };
    Question.find.mockResolvedValue([q]);

    const r = await gradeQuiz('any', [{ questionId: 'q3', text: 'node.js' }]);
    expect(r.score).toBe(1);
  });
});