import "dotenv/config";
import fs from "node:fs";
import path from "node:path";

import { StateGraph, START, END } from "@langchain/langgraph";
import { HumanMessage } from "@langchain/core/messages";

import { State } from "./state.js";
import { supervisor } from "./supervisor.js";
import { financialSpecialist } from "./agents/financial_specialist.js";
import { schedulingSpecialist } from "./agents/scheduling_specialist.js";
import { commsSpecialist } from "./agents/comms_specialist.js";

const graph = new StateGraph(State)
	.addNode("supervisor", supervisor)
	.addNode("financial_specialist", financialSpecialist)
	.addNode("scheduling_specialist", schedulingSpecialist)
	.addNode("comms_specialist", commsSpecialist)
	.addEdge(START, "supervisor")
	.addEdge("supervisor", END)
	.addConditionalEdges("supervisor", (state: typeof State.State) => {
		return state.nextNode;
	})
	.addEdge("financial_specialist", "supervisor")
	.addEdge("scheduling_specialist", "supervisor")
	.addEdge("comms_specialist", END)
	.compile();

const result = await graph.invoke({ messages: [new HumanMessage("olá!")] });

console.log(result);

const drawableGraph = await graph.getGraphAsync();
const graphImage = await drawableGraph.drawMermaidPng();
const graphArrayBuffer = await graphImage.arrayBuffer();

const graphPath = path.resolve("./graph.png");
fs.mkdirSync(path.dirname(graphPath), { recursive: true });
fs.writeFileSync(graphPath, new Uint8Array(graphArrayBuffer));

console.log(drawableGraph);
