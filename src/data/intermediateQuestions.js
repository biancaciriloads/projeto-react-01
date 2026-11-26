import { REFERENCES } from './references';

export const intermediateQuestions = [
  {
    id: 'intermediate-01',
    level: 'intermediate',
    prompt: 'Qual é uma função central do estrato córneo na barreira cutânea?',
    options: [
      { id: 'a', text: 'Limitar a perda de água e dificultar a entrada de agentes externos' },
      { id: 'b', text: 'Produzir diretamente melanina e sebo' },
      { id: 'c', text: 'Conduzir vasos sanguíneos até a superfície' },
      { id: 'd', text: 'Gerar a contração dos músculos da face' },
    ],
    correctOptionId: 'a',
    explanation:
      'A camada córnea, composta por corneócitos e lipídios, participa da proteção contra agentes externos e ajuda a limitar a desidratação dos tecidos subjacentes.',
    reference: REFERENCES.openStaxFunctions,
  },
  {
    id: 'intermediate-02',
    level: 'intermediate',
    prompt: 'Qual fator ambiental é associado de forma importante ao envelhecimento cutâneo extrínseco?',
    options: [
      { id: 'a', text: 'Exposição crônica à radiação ultravioleta' },
      { id: 'b', text: 'Produção fisiológica de suor' },
      { id: 'c', text: 'Descamação normal do estrato córneo' },
      { id: 'd', text: 'Renovação habitual dos queratinócitos' },
    ],
    correctOptionId: 'a',
    explanation:
      'O envelhecimento extrínseco envolve fatores ambientais; a exposição crônica ao sol e à radiação ultravioleta é descrita como um dos principais fatores relacionados ao fotoenvelhecimento.',
    reference: REFERENCES.skinAging,
  },
  {
    id: 'intermediate-03',
    level: 'intermediate',
    prompt: 'De acordo com a literatura sobre glicerol e pele, qual efeito é associado a essa molécula na camada córnea?',
    options: [
      { id: 'a', text: 'Contribuição para hidratação e função de barreira' },
      { id: 'b', text: 'Destruição seletiva dos melanócitos' },
      { id: 'c', text: 'Inibição completa da renovação epidérmica' },
      { id: 'd', text: 'Substituição das fibras de colágeno dérmico' },
    ],
    correctOptionId: 'a',
    explanation:
      'Revisões descrevem o glicerol como participante da hidratação do estrato córneo e da função de barreira; a resposta pode depender do contexto e da formulação cosmética.',
    reference: REFERENCES.glycerolSkin,
  },
  {
    id: 'intermediate-04',
    level: 'intermediate',
    prompt: 'Qual papel bioquímico da vitamina C está relacionado à formação de colágeno?',
    options: [
      { id: 'a', text: 'Atua como cofator de enzimas envolvidas na estabilização da estrutura do colágeno' },
      { id: 'b', text: 'Converte diretamente elastina em queratina' },
      { id: 'c', text: 'Substitui a atividade dos fibroblastos' },
      { id: 'd', text: 'Impede toda degradação fisiológica da matriz extracelular' },
    ],
    correctOptionId: 'a',
    explanation:
      'A vitamina C é cofator das enzimas prolil-hidroxilase e lisil-hidroxilase, importantes para a estabilização da estrutura helicoidal do colágeno.',
    reference: REFERENCES.skinAging,
  },
  {
    id: 'intermediate-05',
    level: 'intermediate',
    prompt: 'Uma revisão recente sobre fotoenvelhecimento discute retinoides tópicos principalmente como agentes que:',
    options: [
      { id: 'a', text: 'Interagem com vias de sinalização cutânea relacionadas à remodelação tecidual' },
      { id: 'b', text: 'Eliminam permanentemente a necessidade de fotoproteção' },
      { id: 'c', text: 'Substituem a avaliação de irritação e tolerabilidade' },
      { id: 'd', text: 'Atuam apenas como pigmentos que refletem radiação ultravioleta' },
    ],
    correctOptionId: 'a',
    explanation:
      'Retinoides são estudados no contexto do fotoenvelhecimento por suas vias de sinalização e possíveis efeitos de remodelação. Isso não significa resultado garantido nem elimina a necessidade de considerar tolerabilidade e contexto clínico.',
    reference: REFERENCES.retinoidsPhotoaging,
  },
  {
    id: 'intermediate-06',
    level: 'intermediate',
    prompt: 'Qual descrição representa melhor o princípio geral de um peeling químico?',
    options: [
      { id: 'a', text: 'Uma quimioesfoliação controlada que desencadeia reparo cutâneo' },
      { id: 'b', text: 'Uma reposição direta de tecido adiposo na derme' },
      { id: 'c', text: 'Uma técnica que atua exclusivamente sobre músculos faciais' },
      { id: 'd', text: 'Uma remoção de pigmento sem qualquer resposta tecidual' },
    ],
    correctOptionId: 'a',
    explanation:
      'A quimioesfoliação produz uma ablação cutânea controlada; a resposta de reparo subsequente é parte da explicação para alterações na aparência da pele. A profundidade e os riscos dependem do agente e do contexto.',
    reference: REFERENCES.chemicalPeels,
  },
  {
    id: 'intermediate-07',
    level: 'intermediate',
    prompt: 'Por que a literatura também descreve o microagulhamento como terapia de indução de colágeno?',
    options: [
      { id: 'a', text: 'Porque microlesões controladas podem desencadear uma resposta de reparo tecidual' },
      { id: 'b', text: 'Porque o procedimento injeta colágeno pronto em todas as camadas da pele' },
      { id: 'c', text: 'Porque ele bloqueia a atividade de todos os fibroblastos' },
      { id: 'd', text: 'Porque sua finalidade é remover permanentemente a epiderme' },
    ],
    correctOptionId: 'a',
    explanation:
      'O microagulhamento é descrito na literatura como terapia de indução de colágeno; o conceito se relaciona à resposta de reparo desencadeada por microlesões. A questão não substitui avaliação nem orientação clínica.',
    reference: REFERENCES.microneedling,
  },
  {
    id: 'intermediate-08',
    level: 'intermediate',
    prompt: 'Qual fenômeno está associado à eletroporação em estudos de transporte através de membranas?',
    options: [
      { id: 'a', text: 'Aumento transitório da permeabilidade da membrana por pulsos elétricos' },
      { id: 'b', text: 'Formação permanente de vasos sanguíneos por calor' },
      { id: 'c', text: 'Contração irreversível das fibras de colágeno por ultrassom' },
      { id: 'd', text: 'Produção de melanina em resposta a corrente contínua' },
    ],
    correctOptionId: 'a',
    explanation:
      'A eletroporação é estudada como método que usa pulsos elétricos para aumentar temporariamente a permeabilidade de membranas e favorecer transporte através delas. Isso não determina, por si só, a eficácia ou indicação de um aparelho estético específico.',
    reference: REFERENCES.electroporation,
  },
  {
    id: 'intermediate-09',
    level: 'intermediate',
    prompt: 'Ao avaliar uma pessoa interessada em peeling químico, qual abordagem é mais coerente com a literatura clínica?',
    options: [
      { id: 'a', text: 'Considerar a queixa, a condição cutânea, o fototipo e expectativas realistas' },
      { id: 'b', text: 'Escolher o agente apenas pela popularidade nas redes sociais' },
      { id: 'c', text: 'Aplicar a mesma indicação para todos os fototipos e condições' },
      { id: 'd', text: 'Desconsiderar o período de recuperação desejado pela pessoa' },
    ],
    correctOptionId: 'a',
    explanation:
      'A revisão recomenda individualizar a decisão conforme a queixa, a condição e o fototipo da pele, a recuperação esperada e o julgamento clínico, com expectativas realistas.',
    reference: REFERENCES.chemicalPeels,
  },
  {
    id: 'intermediate-10',
    level: 'intermediate',
    prompt: 'Por que uma alteração profunda de contorno ou flacidez importante não deve ser presumida como indicação de peeling superficial?',
    options: [
      { id: 'a', text: 'Porque a intervenção deve corresponder à natureza e à profundidade da queixa' },
      { id: 'b', text: 'Porque todo peeling atua igualmente em qualquer tecido' },
      { id: 'c', text: 'Porque a profundidade da queixa não influencia o resultado esperado' },
      { id: 'd', text: 'Porque o peeling é indicado apenas para produzir hidratação imediata' },
    ],
    correctOptionId: 'a',
    explanation:
      'A escolha de uma abordagem deve corresponder ao tipo e à profundidade da alteração. A revisão alerta que queixas como flacidez importante e ptose não são presumidamente responsivas ao peeling.',
    reference: REFERENCES.chemicalPeels,
  },
];
