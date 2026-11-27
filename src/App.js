import { useState } from 'react';
import './App.css';
import CertificatePage from './pages/CertificatePage';
import HomePage from './pages/HomePage';
import LevelTransition from './pages/LevelTransition';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import { calculateResults } from './domain/scoring';
import usePersistentQuiz from './hooks/usePersistentQuiz';
import { downloadCertificatePdf } from './services/certificatePdf';

export default function App() {
  const { state, dispatch, persistenceError } = usePersistentQuiz();
  const [certificateDownloadError, setCertificateDownloadError] = useState(null);

  const handleCertificateDownload = () => {
    try {
      const results = calculateResults(state.answers);
      downloadCertificatePdf({
        name: state.certificateName.trim(),
        correct: results.correct,
        total: results.total,
        percentage: results.percentage,
        completedAt: state.completedAt,
        certificateId: state.certificateId,
      });
      setCertificateDownloadError(null);
    } catch (error) {
      setCertificateDownloadError(
        `Não foi possível gerar o certificado em PDF: ${error.message}`,
      );
    }
  };

  let page;
  switch (state.status) {
    case 'quiz':
      page = (
        <QuizPage
          onAdvance={() => dispatch({ type: 'ADVANCE' })}
          onSelectAnswer={(optionId) =>
            dispatch({ type: 'SELECT_ANSWER', optionId })
          }
          state={state}
        />
      );
      break;
    case 'transition':
      page = (
        <LevelTransition
          onContinue={() => dispatch({ type: 'CONTINUE_LEVEL' })}
          state={state}
        />
      );
      break;
    case 'results':
      page = (
        <ResultsPage
          onCertificate={() => dispatch({ type: 'OPEN_CERTIFICATE' })}
          onReset={() => dispatch({ type: 'RESET' })}
          results={calculateResults(state.answers)}
          state={state}
        />
      );
      break;
    case 'certificate':
      page = (
        <CertificatePage
          downloadError={certificateDownloadError}
          onBack={() => dispatch({ type: 'BACK_TO_RESULTS' })}
          onDownload={handleCertificateDownload}
          onNameChange={(name) =>
            dispatch({ type: 'SET_CERTIFICATE_NAME', name })
          }
          state={state}
        />
      );
      break;
    case 'home':
    default:
      page = <HomePage onStart={() => dispatch({ type: 'START' })} />;
      break;
  }

  return (
    <div className="app-shell">
      {persistenceError && (
        <div className="persistence-alert page-width" role="alert">
          {persistenceError}
        </div>
      )}
      {page}
    </div>
  );
}
