import { LEVELS, QUESTIONS_BY_ID } from '../data/questionBanks';

function Reference({ reference }) {
  const creator = reference.organization || reference.authors;
  const publication = reference.journal
    ? `${reference.journal} · ${reference.year}`
    : reference.year === 's.d.'
      ? 'Sem data de publicação informada · consulta em 2026'
      : reference.year;

  return (
    <a
      className="review-reference"
      href={reference.url}
      rel="noreferrer"
      target="_blank"
    >
      {reference.title}. {creator && `${creator}. `}{publication}
    </a>
  );
}

export default function AnswerKey({ state }) {
  return (
    <section className="results-card" aria-labelledby="answer-key-title">
      <h2 id="answer-key-title">Gabarito comentado e referências</h2>
      <p className="body-copy" style={{ fontSize: 13, marginTop: -10 }}>
        As respostas corretas são exibidas somente após a conclusão das 35 questões.
      </p>
      {LEVELS.map((level) => {
        const orderedQuestions = state.questionOrders[level.id].map(
          (questionId) => QUESTIONS_BY_ID[questionId],
        );

        return (
          <details className="answer-key-level" key={level.id}>
            <summary>
              Nível {String(level.order).padStart(2, '0')} · {level.difficulty}
              <span>{level.questions.length} questões</span>
            </summary>
            {orderedQuestions.map((question, index) => {
              const selectedOption = question.options.find(
                (option) => option.id === state.answers[question.id],
              );
              const correctOption = question.options.find(
                (option) => option.id === question.correctOptionId,
              );
              const wasCorrect = selectedOption?.id === question.correctOptionId;

              return (
                <details className="answer-review" key={question.id}>
                  <summary>
                    <span className="review-question-number">
                      Questão {index + 1}
                    </span>
                    <span className="review-prompt">{question.prompt}</span>
                  </summary>
                  <div className="answer-review-content">
                    <p className="review-result">
                      Sua resposta:{' '}
                      <strong>{selectedOption?.text || 'Não respondida'}</strong>
                      {' · '}
                      {wasCorrect ? 'Correta' : 'Incorreta'}
                    </p>
                    {!wasCorrect && (
                      <p className="review-result">
                        Resposta correta: <strong>{correctOption.text}</strong>
                      </p>
                    )}
                    <p className="review-explanation">{question.explanation}</p>
                    <Reference reference={question.reference} />
                  </div>
                </details>
              );
            })}
          </details>
        );
      })}
    </section>
  );
}
