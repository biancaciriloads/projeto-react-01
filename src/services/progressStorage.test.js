import { createAttempt } from '../domain/quizEngine';
import { clearProgress, readProgress, saveProgress } from './progressStorage';

describe('progress storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('restores a valid attempt with its randomized order and answers', () => {
    const progress = createAttempt(() => 0);
    saveProgress(progress);

    expect(readProgress()).toEqual({ progress, error: null });
  });

  it('reports and ignores an unsupported or corrupted saved state', () => {
    window.localStorage.setItem(
      'bianca-cirilo:estetica-academy:v1',
      JSON.stringify({ version: 99, progress: { status: 'quiz' } }),
    );

    expect(readProgress()).toEqual({
      progress: null,
      error: 'O progresso salvo está incompleto ou pertence a outra versão e foi ignorado.',
    });
  });

  it('clears only the quiz progress key', () => {
    window.localStorage.setItem('another-app', 'keep');
    saveProgress(createAttempt());
    clearProgress();

    expect(readProgress()).toEqual({ progress: null, error: null });
    expect(window.localStorage.getItem('another-app')).toBe('keep');
  });
});
