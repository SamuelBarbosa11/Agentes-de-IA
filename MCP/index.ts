import {
	McpServer,
	type ToolCallback,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { ZodRawShape } from "zod";

import { allDefinitions as calendaryDefinitions } from "./tools/calendar.js";
import { allDefinitions as emailDefinitions } from "./tools/email.js";

const allDefinitions = [...calendaryDefinitions, ...emailDefinitions];

const server = new McpServer(
	{
		name: "secretaria",
		version: "1.0.0",
	},
	{
		capabilities: {
			tools: {},
		},
	}
);

for (const definition of allDefinitions) {
	server.registerTool(
		definition.declaration.name,
		{
			description: definition.declaration.description,
			...(definition.declaration.parameters
				? { inputSchema: definition.declaration.parameters }
				: {}),
		},
		definition.function as unknown as ToolCallback<ZodRawShape>
	);
}

const transport = new StdioServerTransport();

await server.connect(transport);

console.error("MCP Server funcionando!");
