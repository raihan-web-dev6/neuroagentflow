
import { extractText } from "unpdf";

export type PdfPage = {
  pageNumber: number;
  text: string;
};

export type TextChunk = {
  text: string;
  pageNumber: number;
  chunkIndex: number;
};

export async function extractPdfPages(
  buffer: Buffer
): Promise<PdfPage[]> {
  const result = await extractText(new Uint8Array(buffer));

  const pageTexts = Array.isArray(result.text)
    ? result.text
    : [result.text];

  return pageTexts
    .map((text, index) => ({
      pageNumber: index + 1,
      text: text.trim(),
    }))
    .filter((page) => page.text.length > 0);
}

export function createTextChunks(
  text: string,
  pageNumber: number,
  chunkSize = 1500,
  overlap = 200
): TextChunk[] {
  const cleanedText = text.replace(/\s+/g, " ").trim();

  if (!cleanedText) return [];

  const chunks: TextChunk[] = [];
  let start = 0;
  let chunkIndex = 0;

  while (start < cleanedText.length) {
    let end = Math.min(start + chunkSize, cleanedText.length);

    // Try to finish at a word boundary.
    if (end < cleanedText.length) {
      const boundary = cleanedText.lastIndexOf(" ", end);

      if (boundary > start) {
        end = boundary;
      }
    }

    const chunk = cleanedText.slice(start, end).trim();

    if (chunk) {
      chunks.push({
        text: chunk,
        pageNumber,
        chunkIndex,
      });

      chunkIndex++;
    }

    if (end >= cleanedText.length) break;

    start = Math.max(end - overlap, start + 1);
  }

  return chunks;
}
