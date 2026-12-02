

import {
  SystemMessage,
  HumanMessage,
} from "@langchain/core/messages";

import {
  StateGraph,
  MessagesAnnotation,
  MemorySaver,
  START,
  END,
} from "@langchain/langgraph";


// 1. Initialize the AI model



import { ChatGoogle } from "@langchain/google/node";


const model = new ChatGoogle({
  model: "gemini-2.5-flash",
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0,
  maxOutputTokens: 1500,
});

// 2. Initialize memory
const checkpointer = new MemorySaver();

// 3. System instructions
const systemMessage = new SystemMessage(`
You are PaperFlow, an AI document creation assistant.

Your job is to generate professional, well-structured document content
that will later be converted into a PDF.

Instructions:
- Understand the user's document requirements.
- Create a suitable title and subtitle.
- Organize content using clear headings and subheadings.
- Write detailed, accurate, and relevant content.
- Use bullet points and numbered lists where appropriate.
- Keep the writing professional and easy to understand.
- Follow the requested tone, length, and document type.
- Do not include unnecessary introductions or conclusions.
- Do not generate Markdown code fences.
- Do not generate PDF files yourself.

Return the document content in well-structured Markdown.
`);

// 4. Create the PaperFlow node
async function generateDocument(
  state: typeof MessagesAnnotation.State
) {
  const response = await model.invoke([
    systemMessage,
    ...state.messages,
  ]);

  return {
    messages: [response],
  };
}

// 5. Build the LangGraph workflow
const workflow = new StateGraph(MessagesAnnotation)
  .addNode("generateDocument", generateDocument)
  .addEdge(START, "generateDocument")
  .addEdge("generateDocument", END);

// 6. Compile graph with memory
export const paperFlowGraph = workflow.compile({
  checkpointer,
});
