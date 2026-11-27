import { REFERENCES } from './references';

export const difficultQuestions = [
  {
    id: 'difficult-01',
    level: 'difficult',
    prompt:
      'Por que as comunicações entre ramos faciais e do sistema oftálmico são relevantes na avaliação de risco vascular facial?',
    options: [
      { id: 'a', text: 'Porque uma complicação vascular pode comprometer tecidos e, raramente, a visão' },
      { id: 'b', text: 'Porque essas comunicações impedem qualquer obstrução arterial' },
      { id: 'c', text: 'Porque tornam a anatomia facial idêntica entre todas as pessoas' },
      { id: 'd', text: 'Porque eliminam a necessidade de avaliar sinais de complicação' },
    ],
    correctOptionId: 'a',
    explanation:
      'A anatomia vascular facial inclui conexões com ramos oftálmicos. A literatura descreve que eventos vasculares relacionados a preenchedores podem, raramente, estar associados a alterações visuais graves.',
    reference: REFERENCES.facialAnatomy,
  },
  {
    id: 'difficult-02',
    level: 'difficult',
    prompt:
      'Revisões anatômicas descrevem variações no trajeto de vasos faciais. Qual conclusão é mais prudente para a segurança do paciente?',
    options: [
      { id: 'a', text: 'Um ponto chamado “seguro” não substitui conhecimento anatômico e avaliação individual' },
      { id: 'b', text: 'Um mapa facial genérico garante ausência de eventos vasculares' },
      { id: 'c', text: 'A posição dos vasos é constante e igual em todas as pessoas' },
      { id: 'd', text: 'A anatomia vascular só importa em procedimentos cirúrgicos' },
    ],
    correctOptionId: 'a',
    explanation:
      'A variabilidade anatômica torna inadequado tratar um esquema genérico como garantia de segurança. A revisão destaca a importância do conhecimento anatômico e da análise contextual do risco.',
    reference: REFERENCES.facialAnatomy,
  },
  {
    id: 'difficult-03',
    level: 'difficult',
    prompt:
      'Qual evento molecular explica a redução temporária da liberação de acetilcolina pela toxina botulínica tipo A?',
    options: [
      { id: 'a', text: 'Clivagem de SNAP-25, proteína envolvida na exocitose de vesículas sinápticas' },
      { id: 'b', text: 'Ativação permanente dos receptores nicotínicos pós-sinápticos' },
      { id: 'c', text: 'Conversão de acetilcolina em colágeno na junção neuromuscular' },
      { id: 'd', text: 'Degradação direta das proteínas contráteis do músculo' },
    ],
    correctOptionId: 'a',
    explanation:
      'A toxina botulínica tipo A cliva SNAP-25, componente do complexo de exocitose, reduzindo a liberação pré-sináptica de acetilcolina na junção neuromuscular.',
    reference: REFERENCES.botulinumMechanism,
  },
  {
    id: 'difficult-04',
    level: 'difficult',
    prompt:
      'Uma pessoa nota linhas principalmente ao franzir a testa, mas elas diminuem quando o rosto está em repouso. Qual interpretação relaciona melhor o achado ao mecanismo da toxina botulínica?',
    options: [
      { id: 'a', text: 'São linhas dinâmicas, associadas à atividade muscular que a toxina modula' },
      { id: 'b', text: 'São exclusivamente causadas por perda de volume ósseo' },
      { id: 'c', text: 'São cicatrizes permanentes da epiderme sem participação muscular' },
      { id: 'd', text: 'São um sinal que confirma indicação e resultado garantido' },
    ],
    correctOptionId: 'a',
    explanation:
      'Linhas que se acentuam com a contração são descritas como dinâmicas. A toxina botulínica atua na transmissão neuromuscular; a avaliação de uma pessoa não permite prometer resultado individual.',
    reference: REFERENCES.botulinumClinical,
  },
  {
    id: 'difficult-05',
    level: 'difficult',
    prompt:
      'Uma pessoa com diagnóstico de miastenia gravis pergunta sobre toxina botulínica. Qual resposta demonstra raciocínio farmacológico seguro?',
    options: [
      { id: 'a', text: 'A transmissão neuromuscular já está comprometida; é necessária avaliação médica individualizada' },
      { id: 'b', text: 'A condição não é relevante porque a toxina atua apenas na epiderme' },
      { id: 'c', text: 'A dose pode ser escolhida sem revisar o histórico, pois a ação é exclusivamente cosmética' },
      { id: 'd', text: 'O diagnóstico torna obrigatório realizar o procedimento para prevenir fraqueza' },
    ],
    correctOptionId: 'a',
    explanation:
      'A toxina botulínica interfere na transmissão neuromuscular. A literatura discute a miastenia gravis como condição que exige cautela e análise clínica individual, não uma decisão automática em contexto estético.',
    reference: REFERENCES.botulinumMyasthenia,
  },
  {
    id: 'difficult-06',
    level: 'difficult',
    prompt:
      'Qual característica físico-química ajuda a explicar o uso do ácido hialurônico em alguns preenchedores de tecidos moles?',
    options: [
      { id: 'a', text: 'É um glicosaminoglicano com capacidade de interagir com água e compor a matriz extracelular' },
      { id: 'b', text: 'É uma toxina que bloqueia a liberação de acetilcolina' },
      { id: 'c', text: 'É um mineral que substitui permanentemente o tecido ósseo' },
      { id: 'd', text: 'É uma enzima que degrada seletivamente melanina' },
    ],
    correctOptionId: 'a',
    explanation:
      'O ácido hialurônico é um glicosaminoglicano presente na matriz extracelular e tem propriedades de ligação à água. Produtos injetáveis de ácido hialurônico são uma categoria de preenchedores; sua composição e indicação variam por produto.',
    reference: REFERENCES.fillerMaterials,
  },
  {
    id: 'difficult-07',
    level: 'difficult',
    prompt:
      'Qual complicação rara, mas grave, é associada pela FDA à injeção não intencional de preenchedor em um vaso sanguíneo?',
    options: [
      { id: 'a', text: 'Obstrução do fluxo sanguíneo, com possibilidade de necrose, alteração visual ou acidente vascular cerebral' },
      { id: 'b', text: 'Aumento previsível e reversível da produção de melanina' },
      { id: 'c', text: 'Hidratação transitória sem risco para os tecidos' },
      { id: 'd', text: 'Ativação uniforme de fibras musculares em todo o rosto' },
    ],
    correctOptionId: 'a',
    explanation:
      'A FDA descreve a injeção intravascular não intencional como o risco mais preocupante dos preenchedores dérmicos, podendo comprometer a irrigação e, em casos graves, causar necrose, alterações visuais ou acidente vascular cerebral.',
    reference: REFERENCES.fillerSafety,
  },
  {
    id: 'difficult-08',
    level: 'difficult',
    prompt:
      'Qual afirmação diferencia melhor um preenchedor de ácido hialurônico de um bioestimulador de colágeno como PLLA ou CaHA?',
    options: [
      { id: 'a', text: 'Os materiais e mecanismos diferem; PLLA e CaHA são estudados por sua ação bioestimuladora' },
      { id: 'b', text: 'Todos são toxinas botulínicas com a mesma ação neuromuscular' },
      { id: 'c', text: 'Todos têm composição idêntica e resposta clínica intercambiável' },
      { id: 'd', text: 'Bioestimuladores são fibras de colágeno prontas que não envolvem resposta tecidual' },
    ],
    correctOptionId: 'a',
    explanation:
      'Ácido hialurônico, ácido poli-L-láctico e hidroxiapatita de cálcio são materiais distintos. Revisões avaliam PLLA e CaHA como bioestimuladores de colágeno; não se deve presumir equivalência de composição, efeito ou indicação entre produtos.',
    reference: REFERENCES.biostimulators,
  },
  {
    id: 'difficult-09',
    level: 'difficult',
    prompt:
      'Por que não é adequado prometer que um bioestimulador produzirá o mesmo resultado imediato em todas as pessoas?',
    options: [
      { id: 'a', text: 'A resposta envolve características do produto e resposta biológica individual, com evidência e duração variáveis' },
      { id: 'b', text: 'A formação de colágeno é instantânea e idêntica em qualquer organismo' },
      { id: 'c', text: 'Bioestimuladores não interagem com tecidos vivos' },
      { id: 'd', text: 'A literatura demonstra que o resultado é independente do produto e da pessoa' },
    ],
    correctOptionId: 'a',
    explanation:
      'Revisões avaliam eficácia, durabilidade e segurança de diferentes bioestimuladores, mas não justificam garantir um resultado individual imediato ou uniforme.',
    reference: REFERENCES.biostimulators,
  },
  {
    id: 'difficult-10',
    level: 'difficult',
    prompt:
      'Após um procedimento com preenchedor facial, a pessoa relata alteração súbita da visão. Qual é a prioridade de segurança?',
    options: [
      { id: 'a', text: 'Tratar o sinal como potencial emergência e buscar avaliação médica imediata' },
      { id: 'b', text: 'Aguardar alguns dias sem comunicar a equipe responsável' },
      { id: 'c', text: 'Presumir que é um efeito cosmético esperado e tranquilizar sem avaliação' },
      { id: 'd', text: 'Recomendar que a pessoa continue suas atividades e retorne apenas se desejar' },
    ],
    correctOptionId: 'a',
    explanation:
      'Alterações visuais estão entre as complicações graves descritas após comprometimento vascular relacionado a preenchedores. A prioridade é avaliação médica urgente, sem atrasar o encaminhamento.',
    reference: REFERENCES.fillerSafety,
  },
  {
    id: 'difficult-11',
    level: 'difficult',
    prompt:
      'Em um caso hipotético, logo após um preenchimento facial surgem dor intensa e alteração de cor em uma área da pele. Qual interpretação é mais segura?',
    options: [
      { id: 'a', text: 'Pode haver comprometimento vascular; é necessário acionar avaliação médica urgente' },
      { id: 'b', text: 'É necessariamente uma reação transitória sem necessidade de avaliação' },
      { id: 'c', text: 'É um resultado esperado que confirma boa integração do produto' },
      { id: 'd', text: 'É uma reação alérgica que sempre pode aguardar sem avaliação' },
    ],
    correctOptionId: 'a',
    explanation:
      'Dor e alteração cutânea após um preenchimento podem ser sinais de comprometimento da irrigação. O reconhecimento precoce e a avaliação urgente são prioritários; este quiz não ensina manejo de intercorrências.',
    reference: REFERENCES.vascularComplications,
  },
  {
    id: 'difficult-12',
    level: 'difficult',
    prompt:
      'Uma pessoa pede que o profissional anuncie “resultado garantido” para um procedimento estético. Qual conduta é mais compatível com comunicação ética e segurança?',
    options: [
      { id: 'a', text: 'Explicar benefícios possíveis, riscos, limites e variabilidade sem garantir resultado individual' },
      { id: 'b', text: 'Prometer o resultado para aumentar a adesão, mesmo sem evidência individual' },
      { id: 'c', text: 'Omitir riscos para evitar que a pessoa mude de ideia' },
      { id: 'd', text: 'Apresentar uma imagem de outra pessoa como se fosse resultado certo daquele caso' },
    ],
    correctOptionId: 'a',
    explanation:
      'A comunicação deve proteger a pessoa atendida e ser fiel às limitações do conhecimento. Não há base para prometer um resultado clínico individual como garantido.',
    reference: REFERENCES.biomedicineEthics,
  },
  {
    id: 'difficult-13',
    level: 'difficult',
    prompt:
      'Antes de um procedimento, a pessoa demonstra não compreender os riscos relevantes e as alternativas. Qual é a ação mais adequada?',
    options: [
      { id: 'a', text: 'Pausar a decisão, esclarecer informações e respeitar a escolha livre e informada' },
      { id: 'b', text: 'Prosseguir porque a assinatura de um formulário substitui a compreensão' },
      { id: 'c', text: 'Omitir alternativas para evitar atrasar o atendimento' },
      { id: 'd', text: 'Pedir que um acompanhante decida sem ouvir a pessoa atendida' },
    ],
    correctOptionId: 'a',
    explanation:
      'A proteção da pessoa atendida exige comunicação compreensível e respeito à sua decisão. A existência de um formulário, por si só, não substitui o esclarecimento.',
    reference: REFERENCES.biomedicineEthics,
  },
  {
    id: 'difficult-14',
    level: 'difficult',
    prompt:
      'Uma participante aprovada pergunta se o certificado deste quiz a habilita a realizar procedimentos estéticos. Qual resposta é correta?',
    options: [
      { id: 'a', text: 'Não; é um certificado educacional e não substitui habilitação, registro ou regras profissionais' },
      { id: 'b', text: 'Sim; qualquer certificado online autoriza procedimentos invasivos' },
      { id: 'c', text: 'Sim, desde que a nota final seja superior a 70%' },
      { id: 'd', text: 'Sim; o código impresso no certificado equivale a registro profissional' },
    ],
    correctOptionId: 'a',
    explanation:
      'A aprovação atesta apenas a conclusão deste desafio educacional. Ela não concede habilitação profissional, registro em conselho ou autorização para executar procedimentos.',
    reference: REFERENCES.biomedicineEthics,
  },
  {
    id: 'difficult-15',
    level: 'difficult',
    prompt:
      'Uma pessoa solicita uma intervenção cuja indicação não corresponde à queixa avaliada. Qual resposta demonstra julgamento profissional responsável?',
    options: [
      { id: 'a', text: 'Explicar limites e alternativas, não prometer benefício e orientar avaliação apropriada' },
      { id: 'b', text: 'Realizar a intervenção solicitada, pois a preferência elimina contraindicações' },
      { id: 'c', text: 'Oferecer a intervenção mais profunda para compensar a falta de indicação' },
      { id: 'd', text: 'Garantir melhora mesmo quando a literatura não sustenta essa expectativa' },
    ],
    correctOptionId: 'a',
    explanation:
      'A escolha de uma intervenção deve corresponder à queixa, à avaliação e à evidência disponível. A revisão sobre peelings destaca a importância de considerar a condição tratada e de manter expectativas realistas.',
    reference: REFERENCES.chemicalPeels,
  },
];
