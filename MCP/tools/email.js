import { z } from "zod";
const inbox = [
    {
        sender: "Amanda",
        message: "Olaa",
    },
];
const getEmails = {
    function: async () => {
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(inbox),
                },
            ],
            structuredContent: inbox,
        };
    },
    declaration: {
        name: "getEmails",
        description: "Retorna todos os emails da caixa de entrada",
    },
};
const sendEmail = {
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
//# sourceMappingURL=email.js.map