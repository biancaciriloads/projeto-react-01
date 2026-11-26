import Button from '../components/ui/Button';
import SiteFooter from '../components/ui/SiteFooter';
import SiteHeader from '../components/ui/SiteHeader';

const LEVELS = [
  { number: '01', name: 'Essencial', difficulty: 'Fácil', questions: 10 },
  { number: '02', name: 'Aprofundamento', difficulty: 'Intermediário', questions: 10 },
  { number: '03', name: 'Excelência', difficulty: 'Difícil', questions: 15 },
];

export default function HomePage({ onStart }) {
  return (
    <div className="app-shell home-page">
      <SiteHeader note="Estética Academy" />
      <main>
        <section className="home-hero page-width" aria-labelledby="home-title">
          <div className="hero-copy">
            <span className="eyebrow">Conhecimento que transforma</span>
            <h1 className="display-heading" id="home-title">
              Desafio de
              <br />
              Biomedicina
              <br />
              <em>Estética</em>
            </h1>
            <p className="body-copy">
              Uma jornada de conhecimento para celebrar a ciência, o cuidado e a
              beleza em todas as suas formas. São três etapas para testar o que
              você sabe — no seu ritmo.
            </p>
            <div className="hero-actions">
              <Button onClick={onStart}>
                Iniciar desafio <span className="button-arrow" aria-hidden="true">→</span>
              </Button>
              <span className="quiz-privacy">35 questões · sem cadastro</span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit" />
            <div className="hero-medallion">
              <span className="hero-flower">✳</span>
              <span className="hero-number">35</span>
              <span className="hero-number-label">questões de conhecimento</span>
            </div>
            <span className="floating-note">Sua jornada começa aqui</span>
          </div>
        </section>

        <section className="home-stats page-width" aria-label="Informações do desafio">
          <div className="stat-item">
            <span className="stat-value">03</span>
            <span className="stat-label">Níveis de conhecimento</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">25 / 35</span>
            <span className="stat-label">Acertos para aprovação</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">100%</span>
            <span className="stat-label">No seu próprio ritmo</span>
          </div>
        </section>

        <section className="section-block page-width" aria-labelledby="levels-title">
          <div className="section-title-wrap">
            <span className="eyebrow">Uma jornada em três etapas</span>
            <h2 className="section-heading" id="levels-title">Seu conhecimento, em evolução</h2>
            <p className="section-intro">
              Cada nível aprofunda os fundamentos da estética, da compreensão da
              pele à segurança e ao raciocínio clínico.
            </p>
          </div>
          <div className="level-grid">
            {LEVELS.map((level) => (
              <article className="level-card" key={level.number}>
                <span className="level-number">NÍVEL {level.number}</span>
                <h3 className="level-title">{level.name}</h3>
                <span className="level-detail">
                  {level.difficulty} · {level.questions} questões
                </span>
              </article>
            ))}
          </div>
          <p className="body-copy" style={{ textAlign: 'center', marginTop: 24 }}>
            Todas as questões têm o mesmo peso. A aprovação exige pelo menos 25
            acertos (mais de 70% de aproveitamento).
          </p>
        </section>

        <section className="section-block page-width" aria-labelledby="certificate-title">
          <div className="certificate-teaser">
            <div>
              <span className="eyebrow">Uma conquista para guardar</span>
              <h2 className="section-heading" id="certificate-title">
                Conhecimento reconhecido em cada etapa.
              </h2>
              <p className="body-copy">
                Ao alcançar a aprovação, você poderá emitir um certificado
                educacional personalizado com seu nome e resultado.
              </p>
            </div>
            <div className="certificate-preview" aria-label="Prévia ilustrativa do certificado">
              <small>Clínica de Estética Bianca Cirilo</small>
              <strong>Certificado de Conclusão</strong>
              <span>Desafio de Biomedicina Estética</span>
            </div>
          </div>
          <p className="notice" style={{ marginTop: 20 }}>
            O desafio e o certificado têm caráter exclusivamente educacional e
            não representam habilitação profissional.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
