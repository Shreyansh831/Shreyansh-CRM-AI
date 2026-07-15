import { useState } from "react";

export default function ChatBox() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    // User message
    setMessages((prev) => [
      ...prev,
      {
        sender: "You",
        text: message,
      },
    ]);

    const userMessage = message;
    setMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          hcp_name: "",
          specialty: "",
          notes: "",
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: data.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "❌ Backend connection failed.",
        },
      ]);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        background: "#fff",
      }}
    >
      <h3>🤖 AI CRM Assistant</h3>

      <div
        style={{
          height: "300px",
          overflowY: "auto",
          border: "1px solid #ccc",
          borderRadius: "6px",
          padding: "10px",
          marginBottom: "15px",
          background: "#f9f9f9",
        }}
      >
        {messages.length === 0 ? (
          <p style={{ color: "gray" }}>
            Start chatting with the AI...
          </p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              style={{
                marginBottom: "12px",
                padding: "8px",
                borderRadius: "6px",
                background:
                  msg.sender === "You" ? "#e3f2fd" : "#f1f8e9",
              }}
            >
              <strong>{msg.sender}:</strong>
              <br />
              {msg.text}
            </div>
          ))
        )}
      </div>

      <input
        type="text"
        placeholder="Ask AI anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
        style={{
          width: "75%",
          padding: "10px",
          marginRight: "10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );
}