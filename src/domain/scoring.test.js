import { LEVELS, TOTAL_QUESTIONS } from '../data/questionBanks';
import { calculateResults, formatPercentage, PASSING_CORRECT_ANSWERS } from './scoring';

const answersWithCorrectCount = (correctCount) => {
  const questions = LEVELS.flatMap((level) => level.questions);

  return Object.fromEntries(
    questions.map((question, index) => {
      const option = question.options.find(
        (answer) => answer.id !== question.correctOptionId,
      );
      return [
        question.id,
        index < correctCount ? question.correctOptionId : option.id,
      ];
    }),
  );
};

describe('quiz scoring', () => {
  it('approves at 25 correct answers because the exact result is above 70%', () => {
    const result = calculateResults(answersWithCorrectCount(25));

    expect(PASSING_CORRECT_ANSWERS).toBe(25);
    expect(result.correct).toBe(25);
    expect(result.percentage).toBe((25 / 35) * 100);
    expect(result.approved).toBe(true);
  });

  it('does not round 24 correct answers up to the approval threshold', () => {
    const result = calculateResults(answersWithCorrectCount(24));

    expect(result.correct).toBe(24);
    expect(result.percentage).toBe((24 / 35) * 100);
    expect(result.approved).toBe(false);
  });

  it('reports all correct answers and sums per-level totals consistently', () => {
    const result = calculateResults(answersWithCorrectCount(TOTAL_QUESTIONS));

    expect(result.correct).toBe(35);
    expect(result.incorrect).toBe(0);
    expect(result.approved).toBe(true);
    expect(result.byLevel.map((level) => level.total)).toEqual([10, 10, 15]);
    expect(result.byLevel.reduce((total, level) => total + level.correct, 0)).toBe(35);
  });

  it('formats the displayed score with Brazilian decimal punctuation', () => {
    expect(formatPercentage(calculateResults(answersWithCorrectCount(25)).percentage)).toBe(
      '71,4%',
    );
  });
});
