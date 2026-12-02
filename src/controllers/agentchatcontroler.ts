
import { NextRequest, NextResponse } from "next/server";
import { HumanMessage } from "@langchain/core/messages";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import connectDb from "@/lib/db";
import Agent from "@/models/Agent";
import { createAgentGraph } from "@/agents/agentgraph";

export const agentChatController = async (req: NextRequest) => {
  try {
    // ==========================================
    // 1. AUTHENTICATE USER
    // ==========================================

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    // ==========================================
    // 2. GET REQUEST DATA
    // ==========================================

    const body = await req.json();

    const { agentId, message } = body;

    if (
      !agentId ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Agent ID and a valid message are required.",
        },
        { status: 400 }
      );
    }

    // ==========================================
    // 3. VALIDATE AGENT ID
    // ==========================================

    if (!mongoose.Types.ObjectId.isValid(agentId)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid agent ID.",
        },
        { status: 400 }
      );
    }

    // ==========================================
    // 4. CONNECT DATABASE
    // ==========================================

    await connectDb();

    // ==========================================
    // 5. FIND USER'S AGENT
    // ==========================================

    const agent = await Agent.findOne({
      _id: agentId,
      userId: session.user.id,
    });

    if (!agent) {
      return NextResponse.json(
        {
          success: false,
          message: "Agent not found.",
        },
        { status: 404 }
      );
    }

    if (!agent.isActive) {
      return NextResponse.json(
        {
          success: false,
          message: "This agent is currently inactive.",
        },
        { status: 403 }
      );
    }

    // ==========================================
    // 6. CREATE AGENT GRAPH
    // ==========================================

 const {
  graph: agentGraph,
  getImages,
} = await createAgentGraph({
  agentInstructions: agent.instructions || "",
  enabledTools: agent.tools || [],
});

    // ==========================================
    // 7. CONVERSATION THREAD
    // ==========================================

    // One persistent thread per user-agent pair.
    // Use a separate conversationId later
    // when supporting multiple chats per agent.

    const threadId = `${session.user.id}:${agent._id.toString()}:debug-clean-3`;

    // ==========================================
    // 8. RUN AGENT GRAPH
    // ==========================================

    const result = await agentGraph.invoke(
      {
        messages: [
          new HumanMessage(message.trim()),
        ],
      },
      {
        configurable: {
          thread_id: threadId,
        },
        recursionLimit: 5,
      }
    );

    // ==========================================
    // 9. GET FINAL AI RESPONSE
    // ==========================================

    const lastMessage = result.messages.at(-1);

    if (!lastMessage || lastMessage.getType() !== "ai") {
      throw new Error("Agent did not generate a final AI response.");
    }

 return NextResponse.json(
  {
    success: true,
    message: lastMessage.content,
    images: getImages(),
    agent: {
      id: agent._id.toString(),
      name: agent.name,
    },
  },
  { status: 200 }
);

  } catch (error) {
    console.error("Agent Chat Controller Error:", error);

    // ==========================================
    // 10. HANDLE RATE LIMIT ERRORS
    // ==========================================

    const errorMessage =
      error instanceof Error
        ? error.message
        : "Unknown error";

    if (
      errorMessage.includes("429") ||
      errorMessage.toLowerCase().includes("rate limit") ||
      errorMessage.includes("413")
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "The AI service has reached its temporary token limit. Please wait a little and try again.",
        },
        { status: 429 }
      );
    }

    // ==========================================
    // 11. GENERAL ERROR
    // ==========================================

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while processing your message.",
      },
      { status: 500 }
    );
  }
};
