
import { ChatOpenRouter } from "@langchain/openrouter";
import { SystemMessage } from "@langchain/core/messages";
import {
  StateGraph,
  MessagesAnnotation,
  MemorySaver,
  START,
  END,
} from "@langchain/langgraph";

// 1. Initialize the AI model
const model = new ChatOpenRouter({
  model: "anthropic/claude-sonnet-4.5",
  temperature: 0,
  maxTokens: 1024,
});

// 2. Create memory
const checkpointer = new MemorySaver();

// 3. Create the GoCode node
const gocodeNode = async (state: typeof MessagesAnnotation.State) => {
  const response = await model.invoke([
    new SystemMessage(
      `You are GoCode, an AI coding assistant.
       Help users write, understand, and debug code.
       Provide clean, readable and well-explained code.
       Always mention the filename when suggesting a file.
       Never claim you have modified a file unless you actually have.`
    ),
    ...state.messages,
  ]);

  return {
    messages: [response],
  };
};

// 4. Build the graph
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("gocode", gocodeNode)
  .addEdge(START, "gocode")
  .addEdge("gocode", END);

// 5. Compile graph with memory
export const gocodeGraph = workflow.compile({
  checkpointer,
});
