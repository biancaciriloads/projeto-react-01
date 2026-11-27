import { useEffect, useReducer, useRef, useState } from 'react';
import { createHomeState, quizReducer } from '../domain/quizEngine';
import {
  clearProgress,
  readProgress,
  saveProgress,
} from '../services/progressStorage';

export default function usePersistentQuiz() {
  const [initialStorage] = useState(readProgress);
  const [state, dispatch] = useReducer(
    quizReducer,
    initialStorage.progress || createHomeState(),
  );
  const [persistenceError, setPersistenceError] = useState(initialStorage.error);
  const skipFirstEffect = useRef(true);

  useEffect(() => {
    if (skipFirstEffect.current) {
      skipFirstEffect.current = false;
      return;
    }

    try {
      if (state.status === 'home') {
        clearProgress();
      } else {
        saveProgress(state);
      }
      setPersistenceError(null);
    } catch (error) {
      setPersistenceError(
        `Não foi possível salvar seu progresso neste navegador: ${error.message}`,
      );
    }
  }, [state]);

  return { state, dispatch, persistenceError };
}
