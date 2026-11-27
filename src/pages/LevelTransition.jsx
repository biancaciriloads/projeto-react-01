import Button from '../components/ui/Button';
import SiteHeader from '../components/ui/SiteHeader';
import { LEVELS } from '../data/questionBanks';

export default function LevelTransition({ state, onContinue }) {
  const completedLevel = LEVELS[state.levelIndex];
  const nextLevel = LEVELS[state.levelIndex + 1];

  return (
    <div className="app-shell">
      <SiteHeader note="Estética Academy" />
      <main className="app-main">
        <section className="transition-panel">
          <span className="transition-symbol" aria-hidden="true">✦</span>
          <span className="eyebrow">Etapa concluída</span>
          <h1 className="section-heading">
            Você avançou pelo nível {completedLevel.order}.
          </h1>
          <p className="body-copy">
            Cada resposta faz parte da sua jornada. Agora, siga para{' '}
            <strong>{nextLevel.title.toLowerCase()}</strong> e continue explorando
            novos conhecimentos.
          </p>
          <Button onClick={onContinue}>
            Iniciar nível {String(nextLevel.order).padStart(2, '0')} · {nextLevel.difficulty}
            <span className="button-arrow" aria-hidden="true">→</span>
          </Button>
        </section>
      </main>
    </div>
  );
}
