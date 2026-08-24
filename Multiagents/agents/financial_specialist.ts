import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { DynamicStructuredTool } from "@langchain/core/tools";
import type { State } from "../state.js";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ai } from "../google_genai.js";
import z from "zod";

const payBill = new DynamicStructuredTool({
	name: "pay_bill",
	description: "Pagar a conta do usuário",
	schema: z.object({}),
	func: async () => {
		console.log("Pagando conta...");
		return "Conta paga com sucesso!";
	},
});

const getBill = new DynamicStructuredTool({
	name: "get_bill",
	description: "Pagar o valor da conta do usuário",
	schema: z.object({}),
	func: async () => {
		console.log("Buscando valor da conta...");
		return "Sua conta tem um valor de 500 reais";
	},
});

const createBill = new DynamicStructuredTool({
	name: "create_bill",
	description: "Cria uma nova conta para ser paga",
	schema: z.object({ price: z.number() }),
	func: async ({ price }) => {
		console.log("Gerando conta...");
		return "Conta gerada com sucesso!";
	},
});

const agent = createReactAgent({
	llm: ai,
	tools: [payBill, getBill, createBill],
	prompt: new SystemMessage(
		"Você é um analista financeiro de um consultório" +
			"analise a conversa e tome a melhor ação para atender o usuário."
	),
});

export const financialSpecialist = async (state: typeof State.State) => {
	console.log("Financial specialist chamado");

	const result = await agent.invoke(state);

	const response = result.messages[result.messages.length - 1]?.content;

	return {
		messages: [
			new HumanMessage({
				content: "Financial Specialist: " + response,
			}),
		],
	};
};
