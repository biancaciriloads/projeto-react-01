import { useState } from 'react';
import Button from '../components/ui/Button';
import SiteHeader from '../components/ui/SiteHeader';
import { isValidFullName } from '../domain/certificate';
import { calculateResults, formatPercentage } from '../domain/scoring';

const certificateText = (name) =>
  `Certificamos que ${name} concluiu com aproveitamento satisfatório o Desafio de Conhecimentos em Biomedicina Estética da Clínica de Estética Bianca Cirilo, demonstrando conhecimentos teóricos nos níveis básico, intermediário e avançado.`;

export default function CertificatePage({
  state,
  onNameChange,
  onBack,
  onDownload,
  downloadError,
}) {
  const [submitted, setSubmitted] = useState(false);
  const nameIsValid = isValidFullName(state.certificateName);
  const results = calculateResults(state.answers);
  const completedDate = new Date(state.completedAt).toLocaleDateString('pt-BR');
  const validationMessage =
    submitted && !nameIsValid
      ? 'Informe seu nome completo com pelo menos nome e sobrenome, usando letras.'
      : '';

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (nameIsValid) {
      onDownload();
    }
  };

  return (
    <div className="app-shell">
      <SiteHeader note="Certificado educacional" />
      <main className="app-main">
        <div className="certificate-layout page-width">
          <form className="certificate-form-panel" onSubmit={handleSubmit}>
            <span className="eyebrow">Uma conquista para guardar</span>
            <h1>Seu certificado</h1>
            <p className="body-copy" style={{ fontSize: 13 }}>
              Confirme seu nome completo para preparar o documento de conclusão.
            </p>
            <label className="form-label" htmlFor="participant-name">
              Nome completo
            </label>
            <input
              aria-describedby={validationMessage ? 'name-error' : 'name-hint'}
              aria-invalid={Boolean(validationMessage)}
              autoComplete="name"
              className="text-input"
              id="participant-name"
              maxLength={100}
              onChange={(event) => onNameChange(event.target.value)}
              required
              value={state.certificateName}
            />
            {validationMessage ? (
              <span className="form-error" id="name-error" role="alert">
                {validationMessage}
              </span>
            ) : (
              <span className="form-hint" id="name-hint">
                Use o nome que deseja exibir no certificado.
              </span>
            )}
            {downloadError && (
              <div className="error-banner" role="alert">
                {downloadError}
              </div>
            )}
            <div className="result-actions" style={{ justifyContent: 'flex-start' }}>
              <Button disabled={!nameIsValid} type="submit">
                Baixar certificado em PDF
              </Button>
              <Button onClick={() => window.print()} type="button" variant="secondary">
                Imprimir certificado
              </Button>
              <Button onClick={onBack} type="button" variant="secondary">
                Voltar ao resultado
              </Button>
            </div>
            <p className="form-hint">
              O documento é educacional e não representa habilitação profissional.
            </p>
          </form>

          <section
            aria-label="Prévia do certificado"
            className="certificate-preview-sheet"
          >
            <span className="certificate-ornament" aria-hidden="true">✦ ✧ ✦</span>
            <span className="certificate-kicker">Clínica de Estética Bianca Cirilo</span>
            <h2 className="certificate-title">Certificado de Conclusão</h2>
            <span className="certificate-name">
              {state.certificateName.trim() || 'Nome completo da participante'}
            </span>
            <p className="certificate-copy">{certificateText(
              state.certificateName.trim() || '[NOME COMPLETO]',
            )}</p>
            <div className="certificate-meta">
              <span>Desafio de Biomedicina Estética</span>
              <span>Nota: {results.correct}/35 · {formatPercentage(results.percentage)}</span>
              <span>Conclusão: {completedDate}</span>
            </div>
            <span className="certificate-seal" aria-label="Selo de conclusão">
              BC
            </span>
            <p className="certificate-disclaimer">
              Certificado educacional. Não representa habilitação profissional,
              acreditação ou comprovação de autorização para procedimentos.
              Código: {state.certificateId}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
