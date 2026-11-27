import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import SiteHeader from '../components/ui/SiteHeader';
import { LEVELS, TOTAL_QUESTIONS } from '../data/questionBanks';
import { getCurrentQuestion } from '../domain/quizEngine';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizPage({ state, onSelectAnswer, onAdvance }) {
  const level = LEVELS[state.levelIndex];
  const question = getCurrentQuestion(state);
  const selectedAnswer = state.answers[question.id];
  const questionsBeforeLevel = LEVELS
    .slice(0, state.levelIndex)
    .reduce((total, item) => total + item.questions.length, 0);
  const totalProgress = questionsBeforeLevel + state.questionIndex + 1;
  const isLastQuestion = state.questionIndex === level.questions.length - 1;
  const isLastLevel = state.levelIndex === LEVELS.length - 1;
  const actionLabel = isLastQuestion
    ? isLastLevel
      ? 'Ver resultado'
      : 'Concluir nível'
    : 'Próxima pergunta';

  return (
    <div className="app-shell">
      <SiteHeader note="Estética Academy" />
      <main className="app-main">
        <div className="quiz-wrap">
          <div className="quiz-topline">
            <span className="quiz-level-label">
              Nível {String(level.order).padStart(2, '0')} · {level.difficulty}
            </span>
            <span className="quiz-count">
              Questão {state.questionIndex + 1} de {level.questions.length}
            </span>
          </div>

          <ProgressBar
            id="level-progress"
            label={`Progresso do nível ${level.order}`}
            value={state.questionIndex + 1}
            max={level.questions.length}
          />
          <ProgressBar
            id="overall-progress"
            label="Progresso geral"
            value={totalProgress}
            max={TOTAL_QUESTIONS}
          />

          <section className="question-card" aria-labelledby="question-title">
            <span className="question-index">
              {String(level.order).padStart(2, '0')} / 03
            </span>
            <h1 className="question-title" id="question-title" aria-live="polite">
              {question.prompt}
            </h1>
            <div className="answer-list" role="group" aria-labelledby="question-title">
              {question.options.map((option, index) => (
                <button
                  aria-pressed={selectedAnswer === option.id}
                  className="answer-option"
                  disabled={Boolean(selectedAnswer)}
                  key={option.id}
                  onClick={() => onSelectAnswer(option.id)}
                  type="button"
                >
                  <span className="answer-letter" aria-hidden="true">
                    {LETTERS[index]}
                  </span>
                  <span className="answer-text">{option.text}</span>
                </button>
              ))}
            </div>
            <div className="quiz-actions">
              <span className="quiz-privacy">
                Sua resposta será avaliada ao final do desafio.
              </span>
              <Button disabled={!selectedAnswer} onClick={onAdvance}>
                {actionLabel} <span className="button-arrow" aria-hidden="true">→</span>
              </Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
