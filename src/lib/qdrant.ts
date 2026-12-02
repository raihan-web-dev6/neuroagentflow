
import { QdrantClient } from "@qdrant/js-client-rest";

const url = process.env.QDRANT_URL;
const apiKey = process.env.QDRANT_API_KEY;

if (!url || !apiKey) {
  throw new Error("Qdrant environment variables are missing.");
}

export const qdrantClient = new QdrantClient({
  url,
  apiKey,
});

export const RAG_COLLECTION = "neuroagentflow_knowledge";

export const VECTOR_SIZE = 768;

export async function ensureRagCollection() {
  const collections = await qdrantClient.getCollections();

  const exists = collections.collections.some(
    (collection) => collection.name === RAG_COLLECTION
  );

  if (!exists) {
    await qdrantClient.createCollection(RAG_COLLECTION, {
      vectors: {
        size: VECTOR_SIZE,
        distance: "Cosine",
      },
    });

    return true;
  }

  return false;
}

export async function ensureRagIndexes() {
  await ensureRagCollection();

  const collection = await qdrantClient.getCollection(
    RAG_COLLECTION
  );

  const payloadSchema = collection.payload_schema ?? {};

  if (!payloadSchema.userId) {
    await qdrantClient.createPayloadIndex(RAG_COLLECTION, {
      field_name: "userId",
      field_schema: "keyword",
      wait: true,
    });
  }

  if (!payloadSchema.fileId) {
    await qdrantClient.createPayloadIndex(RAG_COLLECTION, {
      field_name: "fileId",
      field_schema: "keyword",
      wait: true,
    });
  }

  return true;
}
