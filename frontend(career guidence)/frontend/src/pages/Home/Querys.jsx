import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { duotoneSpace } from "react-syntax-highlighter/dist/esm/styles/prism";

const Querys = () => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "## 👋 Welcome!\n\n**Ask me anything** about Python, Java, Cloud ☁️ or more!" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessages((prev) => [...prev, { sender: "ai", text: data.answer }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "ai", text: "❌ Error: " + (data.detail || "Something went wrong") },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "⚠️ Server error. Try again later." },
      ]);
    }

    setLoading(false);
    setInput("");
  };

  // 🔥 Markdown renderer with code highlighting + copy button
  const renderMessage = (msg) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");
          return !inline && match ? (
            <div className="relative">
              <button
                className="absolute right-2 top-2 text-xs bg-gray-700 text-white px-2 py-1 rounded hover:bg-gray-600"
                onClick={() => navigator.clipboard.writeText(children)}
              >
                Copy
              </button>
              <SyntaxHighlighter
                style={duotoneSpace}
                language={match[1]}
                PreTag="div"
                className="rounded-md"
              >
                {String(children).replace(/\n$/, "")}
              </SyntaxHighlighter>
            </div>
          ) : (
            <code className="bg-gray-200 px-1 py-0.5 rounded">{children}</code>
          );
        },
      }}
    >
      {msg.text}
    </ReactMarkdown>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Chat area */}
      <div className="flex-1 overflow-y-auto p-6">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-4 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            {/* Avatar */}
            {msg.sender === "ai" && (
              <img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                alt="AI"
                className="w-10 h-10 rounded-full mr-3"
              />
            )}
            <div
              className={`px-4 py-3 rounded-2xl max-w-2xl shadow-md whitespace-pre-wrap ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-900 border"
              }`}
            >
              {msg.sender === "ai" ? renderMessage(msg) : msg.text}
            </div>
            {msg.sender === "user" && (
              <img
                src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                alt="User"
                className="w-10 h-10 rounded-full ml-3"
              />
            )}
          </div>
        ))}

        {/* Loading indicator */}
        {loading && (
          <div className="flex items-center space-x-2 text-gray-500">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
              alt="AI"
              className="w-8 h-8 rounded-full"
            />
            <span className="animate-pulse">💬 Typing...</span>
          </div>
        )}
      </div>

      {/* Input box */}
      <form onSubmit={handleSend} className="p-4 flex bg-white shadow-md">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="💬 Ask your question..."
          className="flex-1 px-4 py-2 border rounded-l focus:outline-none focus:ring focus:border-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-r hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default Querys;
