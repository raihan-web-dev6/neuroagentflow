
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IIntegration extends Document {
  userId: mongoose.Types.ObjectId;

  provider: "google" | "instagram";
  service: "gmail" | "calendar" | "instagram";

  providerAccountId: string;

  email?: string;
  username?: string;
  displayName?: string;

  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;

  scope: string[];

  status: "connected" | "expired" | "revoked" | "error";

  connectedAt: Date;
  lastUsedAt?: Date;

  metadata?: Record<string, unknown>;

  createdAt: Date;
  updatedAt: Date;
}

const IntegrationSchema = new Schema<IIntegration>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    provider: {
      type: String,
      enum: ["google", "instagram"],
      required: true,
    },

    service: {
      type: String,
      enum: ["gmail", "calendar", "instagram"],
      required: true,
    },

    providerAccountId: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      trim: true,
    },

    username: {
      type: String,
      trim: true,
    },

    displayName: {
      type: String,
      trim: true,
    },

    accessToken: {
      type: String,
      required: true,
      select: false,
    },

    refreshToken: {
      type: String,
      select: false,
    },

    expiresAt: {
      type: Date,
    },

    scope: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["connected", "expired", "revoked", "error"],
      default: "connected",
    },

    connectedAt: {
      type: Date,
      default: Date.now,
    },

    lastUsedAt: {
      type: Date,
    },

    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate connections for the same user, provider,
// service and external provider account.
IntegrationSchema.index(
  {
    userId: 1,
    provider: 1,
    service: 1,
    providerAccountId: 1,
  },
  {
    unique: true,
  }
);

const Integration: Model<IIntegration> =
  mongoose.models.Integration ||
  mongoose.model<IIntegration>("Integration", IntegrationSchema);

export default Integration;
