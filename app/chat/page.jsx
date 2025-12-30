"use client";

import { useEffect, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { CgAttachment } from "react-icons/cg";
import { RiVoiceprintLine } from "react-icons/ri";
import { FaArrowUpLong } from "react-icons/fa6";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [sessionId] = useState(() => {
    if (typeof window !== "undefined") {
      let id = localStorage.getItem("sessionId");
      if (!id) {
        id = uuid();
        localStorage.setItem("sessionId", id);
      }
      return id;
    }
  });

  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  const handleInput = () => {
    const el = textareaRef.current;
    el.style.height = "auto"; // reset
    el.style.height = Math.min(el.scrollHeight, 192) + "px"; // max-h-48
  };

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await fetch(`/api/chat/history?sessionId=${sessionId}`);
      const data = await res.json();
      if (data?.messages) {
        setMessages(data.messages);
      }
    };

    fetchHistory();
  }, [sessionId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input, sessionId }),
    });

    const data = await res.json();
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: data.reply },
    ]);
    setLoading(false);
  };

  // console.log("messages : ", messages);

  return (
    <div
      ref={bottomRef}
      className="w-full h-screen flex flex-col bg-[#212121] text-white"
    >
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 flex justify-center">
        <div className="w-full max-w-3xl space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${
                m.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-3 rounded-2xl leading-relaxed text-sm whitespace-pre-wrap
              ${
                m.role === "user"
                  ? "bg-[#303030] max-w-[75%] rounded-br-md"
                  : " max-w-[85%] rounded-bl-md"
              }
            `}
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 text-sm animate-pulse">
              AI is typing...
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {messages.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h3 className="text-3xl text-gray-300">What’s on your mind today?</h3>
        </div>
      )}

      {/* Input */}
      <div className="w-full px-4 pb-4 flex justify-center">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="w-full max-w-3xl"
        >
          <div className="bg-[#303030] rounded-2xl p-2 flex flex-col gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onInput={handleInput}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              className="w-full bg-transparent resize-none px-4 py-3 text-white focus:outline-none max-h-48"
            />

            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                className="flex items-center gap-2 text-sm px-3 py-2 rounded-full border border-gray-600 text-gray-300"
              >
                <CgAttachment />
                Attach
              </button>

              {input.length > 0 ? (
                <button
                  type="submit"
                  className="bg-white text-black rounded-full px-4 py-2 cursor-pointer"
                >
                  <FaArrowUpLong />
                </button>
              ) : (
                <button
                  type="button"
                  className="flex items-center gap-2 bg-[#424242] px-4 py-2 rounded-full text-sm"
                >
                  <RiVoiceprintLine />
                  Voice
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
