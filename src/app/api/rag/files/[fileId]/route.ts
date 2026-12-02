
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

import { deleteRagFile } from "@/lib/rag/storage";
import { deleteFileVectors } from "@/lib/rag/vectors";

export const runtime = "nodejs";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ fileId: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { fileId } = await params;
    const userId = session.user.id;

    // Remove only vectors belonging to this user's file.
    await deleteFileVectors(fileId, userId);

    // Then remove the original file from GridFS.
    await deleteRagFile(fileId, userId);

    return NextResponse.json({
      success: true,
      message: "File and its vectors deleted.",
    });
  } catch (error) {
    console.error("RAG delete error:", error);

    return NextResponse.json(
      { success: false, message: "Could not delete file." },
      { status: 500 }
    );
  }
}
