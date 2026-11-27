import { LEVELS, QUESTIONS_BY_ID } from '../data/questionBanks';

export const shuffle = (items, random = Math.random) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
};

export const createHomeState = () => ({ status: 'home' });

export const createAttempt = (random = Math.random) => ({
  status: 'quiz',
  levelIndex: 0,
  questionIndex: 0,
  questionOrders: Object.fromEntries(
    LEVELS.map((level) => [
      level.id,
      shuffle(level.questions.map((question) => question.id), random),
    ]),
  ),
  optionOrders: Object.fromEntries(
    LEVELS.flatMap((level) =>
      level.questions.map((question) => [
        question.id,
        shuffle(
          question.options.map((option) => option.id),
          random,
        ),
      ]),
    ),
  ),
  answers: {},
});

export const getCurrentQuestion = (state) => {
  if (state.status !== 'quiz') {
    return null;
  }

  const level = LEVELS[state.levelIndex];
  const questionId = state.questionOrders[level.id][state.questionIndex];
  const question = QUESTIONS_BY_ID[questionId];
  const optionOrder = state.optionOrders[questionId];

  return {
    ...question,
    options: optionOrder.map((optionId) =>
      question.options.find((option) => option.id === optionId),
    ),
  };
};

export const getCurrentLevel = (state) =>
  state.status === 'quiz' ? LEVELS[state.levelIndex] : null;

export const quizReducer = (state, action) => {
  switch (action.type) {
    case 'START':
      return createAttempt(action.random);

    case 'SELECT_ANSWER': {
      if (state.status !== 'quiz') {
        return state;
      }

      const question = getCurrentQuestion(state);
      if (
        state.answers[question.id] ||
        !question.options.some((option) => option.id === action.optionId)
      ) {
        return state;
      }

      return {
        ...state,
        answers: { ...state.answers, [question.id]: action.optionId },
      };
    }

    case 'ADVANCE': {
      if (state.status !== 'quiz') {
        return state;
      }

      const currentQuestion = getCurrentQuestion(state);
      if (!state.answers[currentQuestion.id]) {
        return state;
      }

      const level = LEVELS[state.levelIndex];
      if (state.questionIndex < level.questions.length - 1) {
        return { ...state, questionIndex: state.questionIndex + 1 };
      }

      if (state.levelIndex < LEVELS.length - 1) {
        return { ...state, status: 'transition' };
      }

      return {
        ...state,
        status: 'results',
        completedAt: action.completedAt || new Date().toISOString(),
      };
    }

    case 'CONTINUE_LEVEL':
      if (state.status !== 'transition' || state.levelIndex >= LEVELS.length - 1) {
        return state;
      }
      return {
        ...state,
        status: 'quiz',
        levelIndex: state.levelIndex + 1,
        questionIndex: 0,
      };

    case 'RESET':
      return createHomeState();

    default:
      return state;
  }
};
