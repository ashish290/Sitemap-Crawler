import mongoose, { Document, Schema } from "mongoose";

export interface Pages extends Document {
  url: string;
  outgoingLinks: string[];
  incomingLinks: string[];
}

const pageSchema = new Schema<Pages>(
  {
    url: { type: String, required: true, unique: true },
    outgoingLinks: [{ type: String }],
    incomingLinks: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model<Pages>("Page", pageSchema);