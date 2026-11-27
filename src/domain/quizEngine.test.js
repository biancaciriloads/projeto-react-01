import { LEVELS, QUESTIONS_BY_ID, TOTAL_QUESTIONS } from '../data/questionBanks';
import {
  createAttempt,
  createHomeState,
  getCurrentQuestion,
  quizReducer,
  shuffle,
} from './quizEngine';

describe('quiz data and engine', () => {
  it('contains exactly 35 unique questions distributed 10, 10, and 15', () => {
    expect(LEVELS.map((level) => level.questions.length)).toEqual([10, 10, 15]);
    expect(TOTAL_QUESTIONS).toBe(35);
    expect(Object.keys(QUESTIONS_BY_ID)).toHaveLength(35);
  });

  it('keeps every question and answer choice structurally valid', () => {
    const questions = LEVELS.flatMap((level) =>
      level.questions.map((question) => ({ ...question, levelId: level.id })),
    );

    expect(new Set(questions.map((question) => question.id)).size).toBe(35);
    expect(new Set(questions.map((question) => question.prompt)).size).toBe(35);

    questions.forEach((question) => {
      const optionIds = question.options.map((option) => option.id);

      expect(question.level).toBe(question.levelId);
      expect(question.options).toHaveLength(4);
      expect(new Set(optionIds).size).toBe(4);
      expect(optionIds.filter((optionId) => optionId === question.correctOptionId)).toHaveLength(1);
      expect(question.explanation).toBeTruthy();
      expect(question.reference.url).toMatch(/^https:\/\//);
    });
  });

  it('shuffles a copy without mutating the question bank', () => {
    const original = ['a', 'b', 'c', 'd'];
    const shuffled = shuffle(original, () => 0);

    expect(original).toEqual(['a', 'b', 'c', 'd']);
    expect(shuffled).toEqual(['b', 'c', 'd', 'a']);
  });

  it('stores independently shuffled question and answer orders for an attempt', () => {
    const attempt = createAttempt(() => 0);
    const firstLevel = LEVELS[0];
    const firstQuestion = firstLevel.questions[0];

    expect(attempt.questionOrders[firstLevel.id]).toHaveLength(firstLevel.questions.length);
    expect(new Set(attempt.questionOrders[firstLevel.id]).size).toBe(firstLevel.questions.length);
    expect(attempt.questionOrders[firstLevel.id][0]).not.toBe(firstLevel.questions[0].id);
    expect(attempt.optionOrders[firstQuestion.id]).not.toEqual(
      firstQuestion.options.map((option) => option.id),
    );
    expect(getCurrentQuestion(attempt).options.map((option) => option.id)).toEqual(
      attempt.optionOrders[firstQuestion.id],
    );
  });

  it('requires an answer and does not allow changing an answer after selection', () => {
    let state = quizReducer(createHomeState(), { type: 'START', random: () => 0 });
    const question = getCurrentQuestion(state);

    expect(quizReducer(state, { type: 'ADVANCE' })).toBe(state);

    state = quizReducer(state, {
      type: 'SELECT_ANSWER',
      optionId: question.options[0].id,
    });
    const answeredState = state;
    state = quizReducer(state, {
      type: 'SELECT_ANSWER',
      optionId: question.options[1].id,
    });

    expect(state).toBe(answeredState);
    expect(state.answers[question.id]).toBe(question.options[0].id);
  });

  it('moves through every level in order and ends only after all 35 answers', () => {
    let state = quizReducer(createHomeState(), { type: 'START', random: () => 0 });

    LEVELS.forEach((level, levelIndex) => {
      expect(state.status).toBe('quiz');
      expect(state.levelIndex).toBe(levelIndex);

      level.questions.forEach((_, questionIndex) => {
        expect(state.questionIndex).toBe(questionIndex);
        const question = getCurrentQuestion(state);

        state = quizReducer(state, {
          type: 'SELECT_ANSWER',
          optionId: question.options[0].id,
        });
        state = quizReducer(state, {
          type: 'ADVANCE',
          completedAt: '2026-01-01T00:00:00.000Z',
        });

        if (questionIndex < level.questions.length - 1) {
          expect(state.status).toBe('quiz');
        } else if (levelIndex < LEVELS.length - 1) {
          expect(state.status).toBe('transition');
        } else {
          expect(state.status).toBe('results');
        }
      });

      if (levelIndex < LEVELS.length - 1) {
        state = quizReducer(state, { type: 'CONTINUE_LEVEL' });
      }
    });

    expect(Object.keys(state.answers)).toHaveLength(TOTAL_QUESTIONS);
    expect(state.completedAt).toBe('2026-01-01T00:00:00.000Z');
  });

  it('only opens the certificate view when the participant passed', () => {
    const answers = Object.fromEntries(
      LEVELS.flatMap((level) =>
        level.questions.map((question) => [question.id, question.correctOptionId]),
      ),
    );
    const state = {
      ...createAttempt(() => 0),
      status: 'results',
      levelIndex: LEVELS.length - 1,
      questionIndex: LEVELS[LEVELS.length - 1].questions.length - 1,
      completedAt: '2026-01-01T00:00:00.000Z',
      answers,
    };
    const rejectedAnswers = { ...answers };
    const difficultQuestions = LEVELS[LEVELS.length - 1].questions;
    const finalQuestion = difficultQuestions[difficultQuestions.length - 1];
    rejectedAnswers[finalQuestion.id] = finalQuestion.options.find(
      (option) => option.id !== finalQuestion.correctOptionId,
    ).id;
    Object.keys(rejectedAnswers)
      .slice(0, 10)
      .forEach((questionId) => {
        const question = QUESTIONS_BY_ID[questionId];
        rejectedAnswers[questionId] = question.options.find(
          (option) => option.id !== question.correctOptionId,
        ).id;
      });

    expect(quizReducer(state, { type: 'OPEN_CERTIFICATE' }).status).toBe(
      'certificate',
    );
    expect(
      quizReducer(
        { ...state, answers: rejectedAnswers },
        { type: 'OPEN_CERTIFICATE' },
      ),
    ).toEqual({ ...state, answers: rejectedAnswers });
  });
});
