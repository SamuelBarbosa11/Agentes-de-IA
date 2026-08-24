import { Annotation } from "@langchain/langgraph";
import type { BaseMessage, HumanMessage } from "@langchain/core/messages";

export const State = Annotation.Root({
  nextNode: Annotation<string>,
  messages: Annotation<BaseMessage[]>({
    reducer: (currOutput, newOutput) => currOutput.concat(newOutput),
    default: () => [],
  }),
});