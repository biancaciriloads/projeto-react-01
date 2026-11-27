import { difficultQuestions } from './difficultQuestions';
import { easyQuestions } from './easyQuestions';
import { intermediateQuestions } from './intermediateQuestions';

export const LEVELS = [
  {
    id: 'easy',
    order: 1,
    difficulty: 'Fácil',
    title: 'Fundamentos',
    description: 'Anatomia, pele, estética e biossegurança',
    questions: easyQuestions,
  },
  {
    id: 'intermediate',
    order: 2,
    difficulty: 'Intermediário',
    title: 'Aprofundamento',
    description: 'Fisiologia, ativos e recursos estéticos',
    questions: intermediateQuestions,
  },
  {
    id: 'difficult',
    order: 3,
    difficulty: 'Difícil',
    title: 'Excelência',
    description: 'Raciocínio clínico, segurança e ética',
    questions: difficultQuestions,
  },
];

export const TOTAL_QUESTIONS = LEVELS.reduce(
  (total, level) => total + level.questions.length,
  0,
);

export const QUESTIONS_BY_ID = Object.fromEntries(
  LEVELS.flatMap((level) =>
    level.questions.map((question) => [question.id, question]),
  ),
);
