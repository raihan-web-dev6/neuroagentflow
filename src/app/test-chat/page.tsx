"use client";

import { useState } from "react";

export default function TestChat() {
  const [message, setMessage] = useState("Hello, how are you?");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTestChat = async () => {
    try {
      setLoading(true);
      setResponse("");

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Chat request failed");
      }

      setResponse(
        typeof data === "string" ? data : JSON.stringify(data, null, 2)
      );
    } catch (error) {
      setResponse(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] p-6 text-white">
      <div className="mx-auto max-w-2xl pt-16">
        <h1 className="mb-2 text-3xl font-bold">Test AI Chat</h1>

        <p className="mb-8 text-sm text-gray-400">
          Test your LangGraph simple chat API.
        </p>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter your message..."
          className="min-h-32 w-full rounded-xl border border-white/10 bg-white/5 p-4 text-white outline-none focus:border-blue-500"
        />

        <button
          onClick={handleTestChat}
          disabled={loading || !message.trim()}
          className="mt-4 rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {response && (
          <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">
            <h2 className="mb-3 font-semibold text-blue-400">
              AI Response
            </h2>

            <pre className="whitespace-pre-wrap break-words text-sm text-gray-300">
              {response}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}