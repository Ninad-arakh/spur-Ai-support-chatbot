import { connectDB } from "@/lib/db";
import Conversation from "@/models/Conversation";
import Message from "@/models/Message";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ messages: [] });
  }

  await connectDB();

  const conversation = await Conversation.findOne({ sessionId });
  if (!conversation) return NextResponse.json({ messages: [] });

  const messages = await Message.find({
    conversationId: conversation._id,
  }).sort({ createdAt: 1 });

  return NextResponse.json({ messages });
}
