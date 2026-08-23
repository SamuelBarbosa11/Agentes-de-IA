import "dotenv/config";
import { GoogleGenAI, mcpToTool } from "@google/genai";
import readline from "readline";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const serverParams = new StdioClientTransport({
	command: "node",
	args: ["index.js"],
});

const client = new Client({
	name: "secretaria-client",
	version: "1.0.0",
});

await client.connect(serverParams);

const contents = [];

const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
});

process.once("SIGINT", async () => {
	rl.close();
	await client.close();
	process.exit(0);
});

while (true) {
	const query = await new Promise((resolve) => {
		rl.question("Você: ", resolve);
	});

	contents.push({
		role: "user",
		parts: [{ text: query }],
	});

	try {
		const response = await ai.models.generateContent({
			model: "gemini-3.6-flash",
			contents: contents,
			config: {
				tools: [mcpToTool(client)],
			},
		});

		console.log("IA: ", response.candidates[0].content.parts[0].text);
	} catch (error) {
		if (error?.status === 429) {
			console.error(
				"Cota do Gemini excedida. Aguarde alguns segundos ou verifique seu plano e faturamento."
			);
			continue;
		}

		console.error("Erro ao consultar o Gemini:", error);
	}
}
