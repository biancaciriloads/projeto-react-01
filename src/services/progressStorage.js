import { isValidProgress } from '../domain/quizEngine';

const STORAGE_KEY = 'bianca-cirilo:estetica-academy:v1';
const STORAGE_VERSION = 1;

export const readProgress = () => {
  let serialized;

  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return {
      progress: null,
      error: `Não foi possível acessar o armazenamento local do navegador: ${error.message}`,
    };
  }

  if (!serialized) {
    return { progress: null, error: null };
  }

  let savedData;
  try {
    savedData = JSON.parse(serialized);
  } catch (error) {
    return {
      progress: null,
      error: `O progresso salvo não pôde ser lido: ${error.message}`,
    };
  }

  if (
    savedData.version !== STORAGE_VERSION ||
    !isValidProgress(savedData.progress)
  ) {
    return {
      progress: null,
      error: 'O progresso salvo está incompleto ou pertence a outra versão e foi ignorado.',
    };
  }

  return { progress: savedData.progress, error: null };
};

export const saveProgress = (progress) => {
  if (!isValidProgress(progress) || progress.status === 'home') {
    throw new Error('O estado atual do desafio não é válido para persistência.');
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ version: STORAGE_VERSION, progress }),
  );
};

export const clearProgress = () => {
  window.localStorage.removeItem(STORAGE_KEY);
};
