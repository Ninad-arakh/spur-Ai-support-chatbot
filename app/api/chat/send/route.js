import { connectDB } from "@/lib/db";
import Conversation from "@/models/Conversation";
import Message from "@/models/Message";
import { generateReply } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message, sessionId } = await req.json();

    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: "Message cannot be empty" },
        { status: 400 }
      );
    }

    await connectDB();

    let conversation = await Conversation.findOne({ sessionId });

    if (!conversation) {
      conversation = await Conversation.create({ sessionId });
    }

    await Message.create({
      conversationId: conversation._id,
      role: "user",
      content: message,
    });

    const history = await Message.find({ conversationId: conversation._id })
      .sort({ createdAt: 1 })
      .limit(10);

    const reply = await generateReply(
      history.map(m => ({
        role: m.role,
        content: m.content,
      }))
    );

    await Message.create({
      conversationId: conversation._id,
      role: "assistant",
      content: reply,
    });

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}