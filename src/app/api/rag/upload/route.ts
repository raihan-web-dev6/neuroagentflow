
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

import {
  embedText,
  embedImage,
  describeImage,
} from "@/lib/rag/embeddings";

import {
  extractPdfPages,
  createTextChunks,
} from "@/lib/rag/pdf";

import {
  saveRagFile,
  deleteRagFile,
} from "@/lib/rag/storage";

import { saveVectors, type RagPayload } from "@/lib/rag/vectors";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_FILES = 5;

const ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 }
    );
  }

  const userId = session.user.id;
  const savedFileIds: string[] = [];

  try {
    const formData = await request.formData();
    const files = formData.getAll("files");

    if (!files.length || files.length > MAX_FILES) {
      return NextResponse.json(
        {
          success: false,
          message: `Upload between 1 and ${MAX_FILES} files.`,
        },
        { status: 400 }
      );
    }

    const vectorItems: Array<{
      vector: number[];
      payload: RagPayload;
    }> = [];

    const uploadedFiles = [];

    for (const item of files) {
      if (!(item instanceof File)) {
        throw new Error("Invalid uploaded file.");
      }

      if (!ALLOWED_TYPES.includes(item.type)) {
        throw new Error(`Unsupported file type: ${item.name}`);
      }

      if (item.size === 0 || item.size > MAX_FILE_SIZE) {
        throw new Error(
          `${item.name} must be smaller than 10 MB and cannot be empty.`
        );
      }

      const buffer = Buffer.from(await item.arrayBuffer());
      const type = item.type === "application/pdf" ? "pdf" : "image";

      // Save the original file privately in GridFS.
      const fileId = await saveRagFile(buffer, {
        userId,
        originalName: item.name,
        mimeType: item.type,
        type,
        uploadedAt: new Date(),
      });

      savedFileIds.push(fileId);

      if (type === "pdf") {
        const pages = await extractPdfPages(buffer);

        if (!pages.length) {
          throw new Error(
            `${item.name} contains no extractable text. Scanned PDFs need OCR support.`
          );
        }

        for (const page of pages) {
          const chunks = createTextChunks(
            page.text,
            page.pageNumber
          );

          for (const chunk of chunks) {
            const vector = await embedText(chunk.text);

            vectorItems.push({
              vector,
              payload: {
                userId,
                fileId,
                fileName: item.name,
                type: "pdf",
                text: chunk.text,
                pageNumber: chunk.pageNumber,
                chunkIndex: chunk.chunkIndex,
              },
            });
          }
        }
      } else {
        const description = await describeImage(buffer, item.type);
        const vector = await embedImage(buffer, item.type);

        vectorItems.push({
          vector,
          payload: {
            userId,
            fileId,
            fileName: item.name,
            type: "image",
            text: description,
            mimeType: item.type,
          },
        });
      }

      uploadedFiles.push({
        fileId,
        name: item.name,
        type,
        size: item.size,
      });
    }

    await saveVectors(vectorItems);

    return NextResponse.json({
      success: true,
      message: "Files uploaded and processed successfully.",
      files: uploadedFiles,
      chunksCreated: vectorItems.length,
    });
  } catch (error) {
    console.error("RAG upload error:", error);

    // Remove stored files if ingestion fails.
    await Promise.all(
      savedFileIds.map((id) =>
        deleteRagFile(id, userId).catch((cleanupError) => {
          console.error("RAG file cleanup error:", cleanupError);
        })
      )
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "File processing failed.",
      },
      { status: 500 }
    );
  }
}
