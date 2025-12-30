import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Conversation ||
  mongoose.model("Conversation", conversationSchema);
