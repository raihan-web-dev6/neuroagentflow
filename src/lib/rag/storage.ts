
import { GridFSBucket, ObjectId } from "mongodb";
import connectDb from "@/lib/db";

export type RagFileType = "pdf" | "image";

export type RagFileMetadata = {
  userId: string;
  fileId: string;
  originalName: string;
  mimeType: string;
  type: RagFileType;
  uploadedAt: Date;
};

async function getBucket() {
  const connection = await connectDb();
const db = connection?.db;

  if (!db) {
    throw new Error("MongoDB database connection is unavailable.");
  }

  return new GridFSBucket(
  db as unknown as import("mongodb").Db,
  {
    bucketName: "rag_files",
  }
);
}

// Save a private file in MongoDB GridFS.

export async function saveRagFile(
  buffer: Buffer,
  metadata: Omit<RagFileMetadata, "fileId">
): Promise<string> {
  const bucket = await getBucket();
  const fileId = new ObjectId();

  const fullMetadata: RagFileMetadata = {
    ...metadata,
    fileId: fileId.toString(),
  };

 const uploadStream = bucket.openUploadStreamWithId(
  fileId,
  metadata.originalName,
  {
    metadata: fullMetadata,
  }
);

  await new Promise<void>((resolve, reject) => {
    uploadStream.once("finish", resolve);
    uploadStream.once("error", reject);
    uploadStream.end(buffer);
  });

  return fileId.toString();
}


// Read a stored file.
export async function getRagFile(
  fileId: string,
  userId: string
): Promise<{ buffer: Buffer; metadata: RagFileMetadata }> {
  if (!ObjectId.isValid(fileId)) {
    throw new Error("Invalid file ID.");
  }

  const bucket = await getBucket();
  const id = new ObjectId(fileId);

  const files = await bucket.find({
    _id: id,
    "metadata.userId": userId,
  }).toArray();

  const file = files[0];

  if (!file) {
    throw new Error("File not found.");
  }

  const chunks: Buffer[] = [];
  const downloadStream = bucket.openDownloadStream(id);

  for await (const chunk of downloadStream) {
    chunks.push(Buffer.from(chunk));
  }

  return {
    buffer: Buffer.concat(chunks),
    metadata: file.metadata as RagFileMetadata,
  };
}

// List only the current user's files.
export async function listRagFiles(userId: string) {
  const bucket = await getBucket();

  const files = await bucket.find({
    "metadata.userId": userId,
  }).sort({ uploadDate: -1 }).toArray();

  return files.map((file) => ({
  id: file._id.toString(),
  name: file.filename,
  size: file.length,
  ...(file.metadata as RagFileMetadata),
  uploadedAt: file.uploadDate,
}));
}

// Delete a file, but only if it belongs to the current user.
export async function deleteRagFile(
  fileId: string,
  userId: string
): Promise<void> {
  if (!ObjectId.isValid(fileId)) {
    throw new Error("Invalid file ID.");
  }

  const bucket = await getBucket();
  const id = new ObjectId(fileId);

  const files = await bucket.find({
    _id: id,
    "metadata.userId": userId,
  }).toArray();

  if (!files.length) {
    throw new Error("File not found.");
  }

  await bucket.delete(id);
}
