import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAgent extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  knowledgeBase: string;
  instructions: string;
  tools: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AgentSchema = new Schema<IAgent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    knowledgeBase: {
      type: String,
      default: "",
    },

    instructions: {
      type: String,
      required: true,
      trim: true,
    },

    tools: {
      type: [String],
      default: [],
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Agent: Model<IAgent> =
  mongoose.models.Agent ||
  mongoose.model<IAgent>("Agent", AgentSchema);

export default Agent;