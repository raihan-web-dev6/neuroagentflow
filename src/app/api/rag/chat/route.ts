




import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { ragGraph } from "@/agents/rag/graph";




export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { message } = await request.json();

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 4000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a question of up to 4000 characters.",
        },
        { status: 400 }
      );
    }

    const result = await ragGraph.invoke({
      userId: session.user.id,
      question: message.trim(),
      answer: "",
      sources: [],
    });

    return NextResponse.json({
      success: true,
      answer: result.answer,
      sources: result.sources,
    });
  } catch (error) {
    console.error("RAG chat error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "The knowledge base agent could not answer.",
      },
      { status: 500 }
    );
  }
}
