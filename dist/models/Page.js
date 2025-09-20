import mongoose, { Schema } from "mongoose";
const pageSchema = new Schema({
    url: { type: String, required: true, unique: true },
    outgoingLinks: [{ type: String }],
    incomingLinks: [{ type: String }],
}, { timestamps: true });
export default mongoose.model("Page", pageSchema);
