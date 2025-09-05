import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Chatbot.css";

const Chatbot = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const chatContainerRef = useRef(null);
  const navigate = useNavigate();

  const BACKEND_ENDPOINT = import.meta.env.VITE_BACKEND_ENDPOINT || "http://localhost:8000"; // default to localhost

  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);


  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", content: input };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setInput("");

    try {
      const response = await axios.get(
        `${BACKEND_ENDPOINT}/aiResponse/${encodeURIComponent(input)}`
      );

      const botReply = { role: "bot", content: response.data };
      if (botReply.content) {
        setMessages((prevMessages) => [...prevMessages, botReply]);
      }
    } catch (error) {
      console.error("Error fetching response:", error);
    }
  };

  return (
    <div className="chat-container">
      <h2 className="chat-title">AI Food Planner</h2>

      <div ref={chatContainerRef} className="chat-box">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-message-container ${
              msg.role === "user" ? "user-container" : "bot-container"
            }`}
          >
            <div
              className={`chat-message ${
                msg.role === "user" ? "chat-user" : "chat-bot"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div className="chat-input-container">
        <input
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button className="chat-send-button" onClick={sendMessage}>
          🡅
        </button>
      </div>

      <button className="back-button" onClick={() => navigate("/")}>
        ⬅ Back to Home
      </button>
    </div>
  );
};

export default Chatbot;