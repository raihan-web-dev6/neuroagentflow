
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";


import { HumanMessage } from "@langchain/core/messages";


import { generatePDF } from "@/agents/paperflow/generator";
import { authOptions } from "@/auth";
import { paperFlowGraph } from "@/agents/pdfgraph";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    // 1. Check authentication
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 }
      );
    }

    // 2. Get request data
    const body = await req.json();

    const { message, conversationId } = body;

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

    // 3. Create unique conversation thread
    const threadId = `${session.user.id}:${conversationId}`;

    // 4. Run PaperFlow AI graph
    const result = await paperFlowGraph.invoke(
      {
        messages: [new HumanMessage(message.trim())],
      },
      {
        configurable: {
          thread_id: threadId,
        },
      }
    );

    // 5. Get AI-generated document content
    const aiMessage = result.messages[result.messages.length - 1];

    const content =
      typeof aiMessage.content === "string"
        ? aiMessage.content
        : "";

    if (!content.trim()) {
      throw new Error("AI did not generate document content.");
    }

    // 6. Generate PDF
    const pdfBuffer = await generatePDF(content);

    // 7. Return PDF response
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="paperflow-document.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("PaperFlow API Error:", error);

    return NextResponse.json(
      { error: "Failed to generate PDF. Please try again." },
      { status: 500 }
    );
  }
}
