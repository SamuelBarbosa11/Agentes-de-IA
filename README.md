# Agentes de IA

Repositório pessoal para estudar a criação de agentes de IA com Gemini, chamadas de funções, servidores MCP e sistemas multiagentes.

## Estrutura

```text
MCP/
├── index.js             # Servidor MCP via stdin/stdout
├── index.ts             # Código-fonte TypeScript do servidor
├── secretaria.js        # Cliente Gemini que usa o servidor MCP
└── tools/
	├── calendar.js      # Ferramentas de calendário
	├── calendar.ts      # Código-fonte TypeScript do calendário
	├── email.js         # Ferramentas de e-mail
	├── email.ts         # Código-fonte TypeScript do e-mail
	└── interface.*      # Interfaces e tipos usados no MCP

Secretaria/
├── src/
│   ├── secretaria.js    # Agente Gemini com chamadas de função diretas
│   └── tools/           # Ferramentas de calendário e e-mail
└── package.json

Multiagents/
├── index.ts             # Monta e executa o grafo de agentes
├── supervisor.ts        # Decide qual especialista deve atuar
├── state.ts             # Estado compartilhado do grafo
├── google_genai.ts      # Configuração do modelo Gemini
├── agents/
│   ├── financial_specialist.ts  # Ferramentas financeiras
│   ├── scheduling_specialist.ts # Ferramentas de agenda
│   └── comms_specialist.ts      # Comunicação com o cliente
├── .env.example         # Exemplo de variável de ambiente
└── package.json
```

### Diferença entre os exemplos

- `Secretaria`: o agente importa e executa as funções diretamente.
- `MCP`: as ferramentas ficam em um servidor MCP separado, e o cliente conversa com esse servidor usando transporte `stdio`.
- `Multiagents`: usa LangGraph para encaminhar a solicitação entre um supervisor e especialistas de finanças, agenda e comunicação.

## Pré-requisitos

- Node.js 14 ou superior
- Uma chave da API do Gemini

## Configuração

Crie um arquivo `.env` na pasta do exemplo que será executado. Para `Multiagents`, copie o arquivo `.env.example`:

```env
GEMINI_API_KEY=sua_chave_aqui
```

Não versionar o arquivo `.env`.

## Instalação e execução

### Agente com funções diretas

```bash
cd Secretaria
npm install
node src/secretaria.js
```

### Agente com MCP

```bash
cd MCP
npm install
node secretaria.js
```

O cliente inicia o servidor MCP automaticamente. Depois, digite as mensagens no terminal pelo prompt `Você:`. Para encerrar, use `Ctrl+C`.

### Sistema multiagente

```bash
cd Multiagents
npm install
npm run dev
```

Esse exemplo executa uma solicitação de teste (`olá!`), mostra o resultado no terminal e gera o arquivo `graph.png` com uma visualização do grafo. O supervisor pode encaminhar o fluxo para:

- `financial_specialist`: consultar, criar ou pagar contas.
- `scheduling_specialist`: marcar, remarcar ou cancelar consultas.
- `comms_specialist`: resumir as ações e enviar uma comunicação ao cliente.

## Ferramentas disponíveis

- Calendário: consultar a data, listar eventos, marcar e remarcar eventos.
- E-mail: listar a caixa de entrada e simular o envio de mensagens.
- Multiagentes: ferramentas simuladas de contas, consultas e envio de e-mail.

Os calendários e e-mails são mantidos apenas em memória. Eles são dados de teste e são perdidos quando o processo é encerrado; nenhum e-mail real é enviado.

## Observações

- Os arquivos `.js` são os pontos executáveis de `MCP` e `Secretaria`.
- `Multiagents` é executado diretamente em TypeScript pelo `tsx`.
- Os dados e ações dos agentes são simulados: nenhuma conta real é paga, nenhuma consulta real é agendada e nenhum e-mail real é enviado.
- Os três exemplos ainda não possuem testes automatizados configurados.
