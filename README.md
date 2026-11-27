# Bianca Cirilo — Estética Academy

Plataforma web educacional de Biomedicina Estética da Clínica de Estética Bianca Cirilo. O desafio apresenta questões de múltipla escolha com referências científicas, resultados comentados e certificado educacional para participantes aprovados.

## Funcionalidades

- 35 questões em três níveis: 10 fáceis, 10 intermediárias e 15 difíceis.
- Ordem de perguntas e alternativas embaralhada a cada tentativa.
- Progresso sequencial e retomada da tentativa salva no navegador.
- Resultado geral e por nível, com critério de aprovação de pelo menos 25 acertos.
- Gabarito comentado com referências após a conclusão do desafio.
- Certificado educacional em PDF A4 horizontal para participantes aprovados.
- Interface responsiva; progresso armazenado localmente no navegador.

O conteúdo é exclusivamente educacional e não representa habilitação profissional, orientação clínica ou autorização para realizar procedimentos.

## Requisitos

- Node.js e npm.

## Desenvolvimento

```bash
npm install
npm start
```

O servidor de desenvolvimento abre a aplicação em `http://localhost:3000`.

## Testes e build

```bash
npm test -- --watchAll=false
npm run build
```

O build de produção é gerado na pasta `build/` e pode ser publicado em um serviço de hospedagem de sites estáticos, como o Vercel.

## Estrutura principal

- `src/data/`: bancos de perguntas por nível e referências.
- `src/domain/`: regras do quiz, pontuação e validação do certificado.
- `src/hooks/` e `src/services/`: persistência local e geração do PDF.
- `src/components/` e `src/pages/`: componentes reutilizáveis e telas da plataforma.

## Dados e limitações

O progresso e os dados da tentativa ficam no `localStorage` do navegador em uso; não há conta, sincronização entre dispositivos ou armazenamento em servidor. Limpar os dados do navegador remove o progresso salvo. O certificado é gerado localmente e tem caráter educacional, sem validação externa.
