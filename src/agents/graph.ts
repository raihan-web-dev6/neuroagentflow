import { ChatGroq } from "@langchain/groq";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";
import { MongoClient } from "mongodb-checkpoint";
import {
  StateGraph,
  START,
  END,
  MessagesAnnotation,
} from "@langchain/langgraph";

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxTokens: undefined,
  maxRetries: 2,
});

const client = new MongoClient(process.env.MONGODB_URI!);

const checkpointer = new MongoDBSaver({
  client,
  dbName: "langgraph",
});

const chatnode = async (state: typeof MessagesAnnotation.State) => {
  const response = await llm.invoke(state.messages);

  return {
    messages: [response],
  };
};

const workflow = new StateGraph(MessagesAnnotation)
  .addNode("chatnode", chatnode)
  .addEdge(START, "chatnode")
  .addEdge("chatnode", END);

export const chatgraph = workflow.compile({
  checkpointer,
});