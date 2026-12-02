
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  throw new Error("GOOGLE_API_KEY is missing.");
}

const ai = new GoogleGenAI({ apiKey });

export const EMBEDDING_MODEL = "gemini-embedding-2";
export const EMBEDDING_DIMENSIONS = 768;

// Convert text into a vector.
export async function embedText(text: string): Promise<number[]> {
  const cleanedText = text.trim();

  if (!cleanedText) {
    throw new Error("Cannot embed empty text.");
  }

  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: `task: retrieval_document | query: ${cleanedText}`,
    config: {
      outputDimensionality: EMBEDDING_DIMENSIONS,
    },
  });

  const values = response.embeddings?.[0]?.values;

  if (!values || values.length !== EMBEDDING_DIMENSIONS) {
    throw new Error("Gemini returned an invalid text embedding.");
  }

  return values;
}

// Convert an uploaded image into a vector.
export async function embedImage(
  imageBuffer: Buffer,
  mimeType: string
): Promise<number[]> {
  const supportedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!supportedTypes.includes(mimeType)) {
    throw new Error("Unsupported image type.");
  }

  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: [
      {
        parts: [
          {
            inlineData: {
              mimeType,
              data: imageBuffer.toString("base64"),
            },
          },
        ],
      },
    ],
    config: {
      outputDimensionality: EMBEDDING_DIMENSIONS,
    },
  });

  const values = response.embeddings?.[0]?.values;

  if (!values || values.length !== EMBEDDING_DIMENSIONS) {
    throw new Error("Gemini returned an invalid image embedding.");
  }

  return values;
}

// Embed a user's question for similarity search.
export async function embedQuery(question: string): Promise<number[]> {
  const cleanedQuestion = question.trim();

  if (!cleanedQuestion) {
    throw new Error("Question cannot be empty.");
  }

  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: `task: retrieval_query | query: ${cleanedQuestion}`,
    config: {
      outputDimensionality: EMBEDDING_DIMENSIONS,
    },
  });

  const values = response.embeddings?.[0]?.values;

  if (!values || values.length !== EMBEDDING_DIMENSIONS) {
    throw new Error("Gemini returned an invalid query embedding.");
  }

  return values;
}

export async function describeImage(
  imageBuffer: Buffer,
  mimeType: string
): Promise<string> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        parts: [
          {
            text: "Describe this image accurately and in detail. Include visible text, objects, labels, diagrams, charts, and important relationships. Do not guess details that cannot be seen.",
          },
          {
            inlineData: {
              mimeType,
              data: imageBuffer.toString("base64"),
            },
          },
        ],
      },
    ],
  });

  const description = response.text?.trim();

  if (!description) {
    throw new Error("Could not generate an image description.");
  }

  return description;
}
