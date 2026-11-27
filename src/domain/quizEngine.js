import { LEVELS, QUESTIONS_BY_ID } from '../data/questionBanks';
import { createCertificateId } from './certificate';
import { calculateResults } from './scoring';

export const shuffle = (items, random = Math.random) => {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
};

export const createHomeState = () => ({ status: 'home' });

export const isValidProgress = (state) => {
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    return false;
  }
  if (state.status === 'home') {
    return true;
  }
  if (!['quiz', 'transition', 'results', 'certificate'].includes(state.status)) {
    return false;
  }
  if (
    !Number.isInteger(state.levelIndex) ||
    state.levelIndex < 0 ||
    state.levelIndex >= LEVELS.length ||
    !Number.isInteger(state.questionIndex) ||
    !state.questionOrders ||
    !state.optionOrders ||
    !state.answers ||
    typeof state.answers !== 'object' ||
    Array.isArray(state.answers)
  ) {
    return false;
  }

  const currentLevel = LEVELS[state.levelIndex];
  if (
    state.questionIndex < 0 ||
    state.questionIndex >= currentLevel.questions.length
  ) {
    return false;
  }

  const orderedQuestionIds = [];
  for (const level of LEVELS) {
    const order = state.questionOrders[level.id];
    const expectedIds = level.questions.map((question) => question.id);
    if (
      !Array.isArray(order) ||
      order.length !== expectedIds.length ||
      new Set(order).size !== expectedIds.length ||
      order.some((id) => !expectedIds.includes(id))
    ) {
      return false;
    }
    orderedQuestionIds.push(...order);
  }

  for (const questionId of orderedQuestionIds) {
    const question = QUESTIONS_BY_ID[questionId];
    const optionIds = question.options.map((option) => option.id);
    const optionOrder = state.optionOrders[questionId];
    if (
      !Array.isArray(optionOrder) ||
      optionOrder.length !== optionIds.length ||
      new Set(optionOrder).size !== optionIds.length ||
      optionOrder.some((id) => !optionIds.includes(id))
    ) {
      return false;
    }
  }

  const requiredAnsweredIds = new Set();
  for (let index = 0; index < state.levelIndex; index += 1) {
    LEVELS[index].questions.forEach((question) =>
      requiredAnsweredIds.add(question.id),
    );
  }

  const currentOrder = state.questionOrders[currentLevel.id];
  const includeCurrentLevelCount =
    state.status === 'transition'
      ? currentLevel.questions.length
      : state.status === 'results' || state.status === 'certificate'
        ? currentLevel.questions.length
        : state.questionIndex;
  currentOrder
    .slice(0, includeCurrentLevelCount)
    .forEach((questionId) => requiredAnsweredIds.add(questionId));
  const allowedAnsweredIds = new Set(requiredAnsweredIds);
  if (state.status === 'quiz') {
    allowedAnsweredIds.add(currentOrder[state.questionIndex]);
  }

  const answerIds = Object.keys(state.answers);
  if (
    answerIds.some(
      (questionId) =>
        !allowedAnsweredIds.has(questionId) ||
        !QUESTIONS_BY_ID[questionId].options.some(
          (option) => option.id === state.answers[questionId],
        ),
    )
  ) {
    return false;
  }
  if (
    [...requiredAnsweredIds].some(
      (questionId) => !Object.prototype.hasOwnProperty.call(state.answers, questionId),
    )
  ) {
    return false;
  }

  if (state.status === 'transition' && state.levelIndex >= LEVELS.length - 1) {
    return false;
  }
  if (state.status === 'results' || state.status === 'certificate') {
    if (
      state.levelIndex !== LEVELS.length - 1 ||
      state.questionIndex !== currentLevel.questions.length - 1 ||
      !state.completedAt ||
      Number.isNaN(Date.parse(state.completedAt))
    ) {
      return false;
    }
  }
  if (
    state.status === 'certificate' &&
    !calculateResults(state.answers).approved
  ) {
    return false;
  }
  if (
    state.status === 'certificate' &&
    (typeof state.certificateName !== 'string' ||
      typeof state.certificateId !== 'string')
  ) {
    return false;
  }

  return true;
};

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

    case 'OPEN_CERTIFICATE':
      if (state.status !== 'results' || !calculateResults(state.answers).approved) {
        return state;
      }
      return {
        ...state,
        status: 'certificate',
        certificateName: state.certificateName || '',
        certificateId:
          state.certificateId || createCertificateId(state.completedAt),
      };

    case 'SET_CERTIFICATE_NAME':
      if (state.status !== 'certificate') {
        return state;
      }
      return { ...state, certificateName: action.name };

    case 'BACK_TO_RESULTS':
      if (state.status !== 'certificate') {
        return state;
      }
      return { ...state, status: 'results' };

    case 'RESET':
      return createHomeState();

    default:
      return state;
  }
};
