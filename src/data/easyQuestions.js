const openStaxLayers = {
  title: 'Anatomy and Physiology 2e — 5.1 Layers of the Skin',
  organization: 'OpenStax, Rice University',
  year: '2022',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-1-layers-of-the-skin',
};

const openStaxAccessoryStructures = {
  title: 'Anatomy and Physiology 2e — 5.2 Accessory Structures of the Skin',
  organization: 'OpenStax, Rice University',
  year: '2022',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-2-accessory-structures-of-the-skin',
};

const openStaxFunctions = {
  title: 'Anatomy and Physiology 2e — 5.3 Functions of the Integumentary System',
  organization: 'OpenStax, Rice University',
  year: '2022',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/5-3-functions-of-the-integumentary-system',
};

const cdcHandHygiene = {
  title: 'Guideline for Hand Hygiene in Healthcare Settings',
  organization: 'Centers for Disease Control and Prevention',
  year: '2002',
  url: 'https://www.cdc.gov/infection-control/hcp/hand-hygiene/index.html',
};

export const easyQuestions = [
  {
    id: 'easy-01',
    level: 'easy',
    prompt: 'Qual é a camada mais superficial entre as duas camadas principais da pele?',
    options: [
      { id: 'a', text: 'Epiderme' },
      { id: 'b', text: 'Derme reticular' },
      { id: 'c', text: 'Hipoderme' },
      { id: 'd', text: 'Fáscia profunda' },
    ],
    correctOptionId: 'a',
    explanation:
      'A epiderme é a camada epitelial externa. A derme fica abaixo dela; a hipoderme é um tecido associado que se encontra mais profundamente.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-02',
    level: 'easy',
    prompt: 'Qual afirmação sobre a vascularização da pele está correta?',
    options: [
      { id: 'a', text: 'A epiderme possui uma rede própria de vasos sanguíneos.' },
      { id: 'b', text: 'A epiderme é avascular, enquanto a derme contém vasos sanguíneos.' },
      { id: 'c', text: 'A derme é avascular e recebe vasos diretamente da epiderme.' },
      { id: 'd', text: 'Tanto a epiderme quanto a derme são completamente avasculares.' },
    ],
    correctOptionId: 'b',
    explanation:
      'A epiderme não contém vasos sanguíneos; a derme, mais profunda, é vascularizada e também abriga estruturas como folículos e glândulas.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-03',
    level: 'easy',
    prompt: 'Qual célula produz melanina na epiderme?',
    options: [
      { id: 'a', text: 'Fibroblasto' },
      { id: 'b', text: 'Melanócito' },
      { id: 'c', text: 'Sebócito' },
      { id: 'd', text: 'Adipócito' },
    ],
    correctOptionId: 'b',
    explanation:
      'Os melanócitos produzem melanina e estão distribuídos na camada basal da epiderme. A melanina contribui para a pigmentação e ajuda a proteger células epidérmicas contra danos por radiação ultravioleta.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-04',
    level: 'easy',
    prompt: 'Em qual estrato epidérmico predominam células queratinizadas mortas que descamam continuamente?',
    options: [
      { id: 'a', text: 'Estrato basal' },
      { id: 'b', text: 'Estrato espinhoso' },
      { id: 'c', text: 'Estrato córneo' },
      { id: 'd', text: 'Estrato papilar' },
    ],
    correctOptionId: 'c',
    explanation:
      'O estrato córneo é a porção mais externa da epiderme e contém queratinócitos mortos que são eliminados e substituídos por células vindas das camadas mais profundas.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-05',
    level: 'easy',
    prompt: 'Qual componente estrutural predomina na derme e contribui para sua resistência mecânica?',
    options: [
      { id: 'a', text: 'Tecido conjuntivo denso irregular' },
      { id: 'b', text: 'Epitélio simples cúbico' },
      { id: 'c', text: 'Tecido cartilaginoso elástico' },
      { id: 'd', text: 'Tecido muscular estriado' },
    ],
    correctOptionId: 'a',
    explanation:
      'A derme é formada principalmente por tecido conjuntivo denso irregular, que sustenta a pele e contém vasos, nervos, folículos e glândulas.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-06',
    level: 'easy',
    prompt: 'Na matriz extracelular cutânea, qual é a função geral das fibras de elastina?',
    options: [
      { id: 'a', text: 'Permitir deformação e retorno elástico do tecido' },
      { id: 'b', text: 'Produzir pigmento na camada basal' },
      { id: 'c', text: 'Formar a principal barreira lipídica do estrato córneo' },
      { id: 'd', text: 'Produzir sebo na superfície da pele' },
    ],
    correctOptionId: 'a',
    explanation:
      'As fibras elásticas permitem que tecidos como a derme se deformem e recuperem parte de sua forma. A sustentação e a resistência à tração dependem principalmente da matriz rica em colágeno.',
    reference: openStaxLayers,
  },
  {
    id: 'easy-07',
    level: 'easy',
    prompt: 'Qual estrutura cutânea secreta sebo?',
    options: [
      { id: 'a', text: 'Glândula sebácea' },
      { id: 'b', text: 'Glândula sudorípara écrina' },
      { id: 'c', text: 'Corpúsculo de Meissner' },
      { id: 'd', text: 'Folículo piloso' },
    ],
    correctOptionId: 'a',
    explanation:
      'As glândulas sebáceas secretam sebo e geralmente estão associadas a folículos pilosos. As glândulas sudoríparas produzem suor, não sebo.',
    reference: openStaxAccessoryStructures,
  },
  {
    id: 'easy-08',
    level: 'easy',
    prompt: 'Como a evaporação do suor contribui para a termorregulação?',
    options: [
      { id: 'a', text: 'Dissipa calor da superfície corporal' },
      { id: 'b', text: 'Aumenta a produção de melanina' },
      { id: 'c', text: 'Retém calor ao bloquear a circulação dérmica' },
      { id: 'd', text: 'Estimula a produção de queratina pelos fibroblastos' },
    ],
    correctOptionId: 'a',
    explanation:
      'Quando o suor evapora na superfície da pele, o calor é dissipado para o ambiente, contribuindo para o resfriamento corporal.',
    reference: openStaxFunctions,
  },
  {
    id: 'easy-09',
    level: 'easy',
    prompt: 'Em uma rotina de atendimento, qual conduta de higiene das mãos é recomendada pelo CDC?',
    options: [
      { id: 'a', text: 'Higienizar as mãos antes e depois do contato com cada paciente' },
      { id: 'b', text: 'Higienizar as mãos apenas ao final do turno' },
      { id: 'c', text: 'Usar luvas como substituto da higiene das mãos' },
      { id: 'd', text: 'Higienizar as mãos apenas quando houver sujidade visível' },
    ],
    correctOptionId: 'a',
    explanation:
      'A higiene das mãos antes e depois do contato com o paciente é uma recomendação central para reduzir a transmissão de microrganismos em ambientes de cuidado. O uso de luvas não substitui essa medida.',
    reference: cdcHandHygiene,
  },
  {
    id: 'easy-10',
    level: 'easy',
    prompt: 'Qual estrutura funciona como uma barreira inicial contra perda de água e agentes ambientais?',
    options: [
      { id: 'a', text: 'Estrato córneo íntegro' },
      { id: 'b', text: 'Camada de tecido adiposo da hipoderme isoladamente' },
      { id: 'c', text: 'Folículo piloso em fase anágena' },
      { id: 'd', text: 'Glândula sudorípara apócrina' },
    ],
    correctOptionId: 'a',
    explanation:
      'A camada córnea, com queratina e lipídios intercelulares, participa da barreira cutânea e ajuda a limitar a perda de água e a entrada de agentes externos.',
    reference: openStaxFunctions,
  },
];
