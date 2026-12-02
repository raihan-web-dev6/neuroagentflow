import { NextRequest, NextResponse } from "next/server";
import { HumanMessage } from "@langchain/core/messages";
import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { chatgraph } from "@/agents/graph";

export const chatController = async (req: NextRequest) => {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { message: "Message is required" },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const threadId = String(session.user.id);

    const data = await chatgraph.invoke(
      {
        messages: [new HumanMessage(message)],
      },
      {
        configurable: { thread_id: threadId },
      }
    );

    const lastMessage = data.messages[data.messages.length - 1].content;

    return NextResponse.json(lastMessage, { status: 200 });

  } catch (error) {
    console.error("Chat Controller Error:", error);

    return NextResponse.json(
      { message: "Chat controller error" },
      { status: 500 }
    );
  }
};