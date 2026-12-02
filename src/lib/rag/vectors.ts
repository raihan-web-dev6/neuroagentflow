
import { randomUUID } from "crypto";

import {
  qdrantClient,
  RAG_COLLECTION,
  ensureRagIndexes,
} from "@/lib/qdrant";

export type RagPayload = {
  userId: string;
  fileId: string;
  fileName: string;
  type: "pdf" | "image";
  text?: string;
  pageNumber?: number;
  chunkIndex?: number;
  mimeType?: string;
};

export async function saveVectors(
  items: Array<{
    vector: number[];
    payload: RagPayload;
  }>
) {
  if (!items.length) return;

  await ensureRagIndexes();

  await qdrantClient.upsert(RAG_COLLECTION, {
    wait: true,
    points: items.map((item) => ({
      id: randomUUID(),
      vector: item.vector,
      payload: item.payload,
    })),
  });
}

export async function searchVectors(
  vector: number[],
  userId: string,
  limit = 6
) {
  await ensureRagIndexes();

  const response = await qdrantClient.query(RAG_COLLECTION, {
    query: vector,
    limit,
    with_payload: true,
    filter: {
      must: [
        {
          key: "userId",
          match: { value: userId },
        },
      ],
    },
  });

  return response.points.map((point) => ({
    id: point.id,
    score: point.score,
    payload: point.payload as RagPayload,
  }));
}

export async function deleteFileVectors(
  fileId: string,
  userId: string
) {
  await ensureRagIndexes();

  await qdrantClient.delete(RAG_COLLECTION, {
    wait: true,
    filter: {
      must: [
        {
          key: "fileId",
          match: { value: fileId },
        },
        {
          key: "userId",
          match: { value: userId },
        },
      ],
    },
  });
}
