
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { HumanMessage } from "@langchain/core/messages";
import { gocodeGraph } from "@/agents/codinggraph";

export async function POST(req: NextRequest) {
  try {
    // 1. Check authentication
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Get request data
    const { message, conversationId } = await req.json();

    if (
      typeof message !== "string" ||
      !message.trim() ||
      typeof conversationId !== "string" ||
      !conversationId.trim()
    ) {
      return NextResponse.json(
        { error: "Message and conversation ID are required." },
        { status: 400 }
      );
    }

    // 3. Create a user-specific thread ID
    const threadId = `${session.user.id}:${conversationId}`;

    // 4. Run the GoCode graph
    const result = await gocodeGraph.invoke(
      {
        messages: [new HumanMessage(message)],
      },
      {
        configurable: {
          thread_id: threadId,
        },
      }
    );

    // 5. Get the AI response
    const lastMessage = result.messages.at(-1);

    return NextResponse.json({
      success: true,
      response: lastMessage?.content ?? "",
    });

  } catch (error) {
    console.error("GoCode API error:", error);

    return NextResponse.json(
      { error: "Something went wrong with GoCode." },
      { status: 500 }
    );
  }
}
