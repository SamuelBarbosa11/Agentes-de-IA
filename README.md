# Agentes de IA

Repositório pessoal para estudar a criação de agentes de IA com Gemini, chamadas de funções e servidores MCP.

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
```

### Diferença entre os exemplos

- `Secretaria`: o agente importa e executa as funções diretamente.
- `MCP`: as ferramentas ficam em um servidor MCP separado, e o cliente conversa com esse servidor usando transporte `stdio`.

## Pré-requisitos

- Node.js 14 ou superior
- Uma chave da API do Gemini

## Configuração

Crie um arquivo `.env` na pasta do exemplo que será executado:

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

## Ferramentas disponíveis

- Calendário: consultar a data, listar eventos, marcar e remarcar eventos.
- E-mail: listar a caixa de entrada e simular o envio de mensagens.

Os calendários e e-mails são mantidos apenas em memória. Eles são dados de teste e são perdidos quando o processo é encerrado; nenhum e-mail real é enviado.

## Observações

- Os arquivos `.js` são os pontos executáveis atuais.
- Os arquivos `.ts` em `MCP` servem como código-fonte tipado; o projeto ainda não possui scripts de build, desenvolvimento ou testes configurados.
