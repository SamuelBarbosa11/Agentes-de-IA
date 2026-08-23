const inbox = [
  {
    sender: "Amanda",
    message: "Olaa"
  }
]

const getEmails = {
	function: () => {
		return inbox;
	},
	declaration: {
		name: "getEmails",
		description: "Retorna todos os emails da caixa de entrada",
	},
};

const sendEmail = {
	function: ({contact, message}) => {
		console.log(`**Email enviado para ${contact}: ${message}`);
	},
	declaration: {
		name: "sendEmail",
		description: "Envia um email para um contato",
		parameters: {
			type: "OBJECT",
			properties: {
				contact: {
					type: "STRING",
					description: "O nome do contato para enviar a mensagem",
				},
				message: {
					type: "STRING",
					description: "A mensagem para ser enviada",
				},
			},
			required: ["contact", "message"],
		},
	},
};

const allDefinitions = [getEmails, sendEmail];

export { allDefinitions };