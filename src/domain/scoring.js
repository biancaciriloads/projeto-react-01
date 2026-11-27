import { LEVELS, TOTAL_QUESTIONS } from '../data/questionBanks';

export const PASSING_CORRECT_ANSWERS = 25;

export const calculateResults = (answers) => {
  const byLevel = LEVELS.map((level) => {
    const correct = level.questions.filter(
      (question) => answers[question.id] === question.correctOptionId,
    ).length;

    return {
      id: level.id,
      order: level.order,
      difficulty: level.difficulty,
      title: level.title,
      correct,
      total: level.questions.length,
      percentage: (correct / level.questions.length) * 100,
    };
  });

  const correct = byLevel.reduce((total, level) => total + level.correct, 0);
  const percentage = (correct / TOTAL_QUESTIONS) * 100;

  return {
    correct,
    incorrect: TOTAL_QUESTIONS - correct,
    total: TOTAL_QUESTIONS,
    percentage,
    approved: correct >= PASSING_CORRECT_ANSWERS,
    byLevel,
  };
};

export const formatPercentage = (percentage) =>
  `${percentage.toLocaleString('pt-BR', {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  })}%`;
