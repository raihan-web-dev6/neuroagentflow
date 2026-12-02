
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import { listRagFiles } from "@/lib/rag/storage";

export const runtime = "nodejs";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const files = await listRagFiles(session.user.id);

    return NextResponse.json({
      success: true,
      files,
    });
  } catch (error) {
    console.error("RAG files error:", error);

    return NextResponse.json(
      { success: false, message: "Could not load files." },
      { status: 500 }
    );
  }
}
