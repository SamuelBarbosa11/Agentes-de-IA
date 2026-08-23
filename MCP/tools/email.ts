import type { Tool } from "./interface.js";
import { z } from "zod";

interface Email {
	sender: string;
	message: string;
}

interface SendEmailArgs {
	contact: string;
	message: string;
}

const inbox: Email[] = [
	{
		sender: "Amanda",
		message: "Olaa",
	},
];

const getEmails: Tool = {
	function: async () => {
		return {
			content: [
				{
					type: "text",
					text: JSON.stringify(inbox),
				},
			],
			structuredContent: { inbox },
		};
	},
	declaration: {
		name: "getEmails",
		description: "Retorna todos os emails da caixa de entrada",
	},
};

const sendEmail: Tool<SendEmailArgs> = {
	function: async ({ contact, message }) => {
		return {
			content: [
				{
					type: "text",
					text: `**Email enviado para ${contact}: ${message}`,
				},
			],
		};
	},
	declaration: {
		name: "sendEmail",
		description: "Envia um email para um contato",
		parameters: {
			contact: z.string().describe("O nome do contato para enviar a mensagem"),
			message: z.string().describe("A mensagem para ser enviada"),
		},
	},
};

const allDefinitions = [getEmails, sendEmail];

export { allDefinitions };
