import Button from '../components/ui/Button';
import SiteHeader from '../components/ui/SiteHeader';
import AnswerKey from '../components/AnswerKey';
import { formatPercentage } from '../domain/scoring';

const CONFETTI_COLORS = ['#a45b68', '#b69863', '#e3b8ad', '#d7c59f', '#7f3f4b'];

function Confetti() {
  return (
    <div className="confetti-layer" aria-hidden="true">
      {Array.from({ length: 42 }, (_, index) => (
        <span
          className="confetti-piece"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
            animationDelay: `${(index % 9) * 90}ms`,
            '--drift': `${((index * 19) % 160) - 80}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function ResultsPage({
  results,
  state,
  onCertificate,
  onReset,
}) {
  const lowestPercentage = Math.min(
    ...results.byLevel.map((level) => level.percentage),
  );
  const focusLevels = results.byLevel.filter(
    (level) => level.percentage === lowestPercentage,
  );

  return (
    <div className="app-shell">
      <SiteHeader note="Resultado do desafio" />
      <main className="app-main">
        <div className="results-wrap">
          {results.approved && <Confetti />}
          <section className="results-hero" aria-labelledby="results-title">
            <div
              className="score-ring"
              role="img"
              aria-label={`Aproveitamento de ${formatPercentage(results.percentage)}`}
              style={{ '--score': `${results.percentage}%` }}
            >
              <div className="score-ring-inner" aria-hidden="true">
                <span className="score-value">{formatPercentage(results.percentage)}</span>
                <span className="score-caption">aproveitamento</span>
              </div>
            </div>
            <div className="result-copy">
              <span className="eyebrow">
                {results.approved ? 'Uma conquista para celebrar' : 'Sua jornada continua'}
              </span>
              <h1 id="results-title">
                {results.approved ? 'Parabéns pela dedicação.' : 'Continue evoluindo.'}
              </h1>
              <p>
                {results.approved
                  ? 'Você concluiu o desafio com aproveitamento satisfatório e pode emitir seu certificado educacional.'
                  : 'Cada etapa amplia seu conhecimento. Revise seus comentários e volte a tentar quando estiver pronta.'}
              </p>
              <span className={`result-status${results.approved ? '' : ' is-failed'}`}>
                {results.approved ? 'Aprovada' : 'Não aprovada'}
              </span>
            </div>
          </section>

          <section className="results-card" aria-labelledby="summary-title">
            <h2 id="summary-title">Seu resultado</h2>
            <div className="home-stats">
              <div className="stat-item">
                <span className="stat-value">{results.correct}</span>
                <span className="stat-label">Acertos</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{results.incorrect}</span>
                <span className="stat-label">Erros</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{results.total}</span>
                <span className="stat-label">Questões</span>
              </div>
            </div>
            <p className="body-copy" style={{ marginBottom: 0 }}>
              Aprovação: pelo menos 25 acertos (mais de 70% sem arredondamento).
            </p>
          </section>

          <section className="results-card" aria-labelledby="level-results-title">
            <h2 id="level-results-title">Desempenho por nível</h2>
            {results.byLevel.map((level) => (
              <div className="level-result" key={level.id}>
                <span className="level-result-name">
                  Nível {String(level.order).padStart(2, '0')} · {level.difficulty}
                </span>
                <div
                  className="progress-track"
                  role="img"
                  aria-label={`${level.title}: ${level.correct} de ${level.total} acertos`}
                >
                  <div
                    className="progress-fill"
                    style={{ width: `${level.percentage}%` }}
                  />
                </div>
                <span className="level-result-score">
                  {level.correct}/{level.total}
                </span>
              </div>
            ))}
            {!results.approved && (
              <p className="notice" style={{ marginTop: 24 }}>
                Para sua próxima tentativa, comece revisando:{' '}
                {focusLevels
                  .map((level) => `Nível ${String(level.order).padStart(2, '0')}`)
                  .join(', ')}
                .
              </p>
            )}
          </section>

          <AnswerKey state={state} />

          <div className="result-actions">
            {results.approved ? (
              <>
                <Button onClick={onCertificate}>
                  Emitir meu certificado
                  <span className="button-arrow" aria-hidden="true">→</span>
                </Button>
                <Button onClick={onReset} variant="secondary">
                  Refazer desafio
                </Button>
              </>
            ) : (
              <Button onClick={onReset}>
                Tentar novamente
                <span className="button-arrow" aria-hidden="true">→</span>
              </Button>
            )}
          </div>
          <p className="certificate-disclaimer" style={{ marginInline: 'auto', textAlign: 'center' }}>
            Este desafio tem caráter educacional e não representa habilitação profissional.
          </p>
        </div>
      </main>
    </div>
  );
}
