import React, { useState, useRef, useEffect } from "react";
import { X, MessageCircle, Send } from "lucide-react";
import { useAfqTheme } from "../context/ThemeContext";
import LoadingLogo from "../assets/logo/LoadingLogo.png"; // adjust path

export default function AfriquiaAssistant() {
  const { mode } = useAfqTheme();
  const isDark = mode === "dark";

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Bonjour 👋 Je suis l'assistant Afriquia. Comment puis-je vous aider ?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /** ===============================================================
   * 🔥 FUTURE LLM BACKEND INTEGRATION
   * =============================================================== */
  async function sendToLLM(userMessage) {
    // 👇 Later you will replace this with your LLM API call
    return new Promise((resolve) =>
      setTimeout(
        () =>
          resolve(
            "Je traiterai bientôt vos demandes lorsque l'IA Afriquia sera connectée 🤖✨"
          ),
        600
      )
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const msg = {
      id: Date.now(),
      sender: "user",
      text: inputValue,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, msg]);
    setInputValue("");

    // --- CALL LLM
    const botReply = await sendToLLM(msg.text);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: "bot",
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  }

  function ChatBubble({ m }) {
    const isBot = m.sender === "bot";

    return (
      <div
        style={{
          alignSelf: isBot ? "flex-start" : "flex-end",
          background: isBot
            ? (isDark ? "rgba(255,255,255,0.08)" : "#fff")
            : "#6DBE45",
          color: isBot ? (isDark ? "#EAEFF5" : "#0B2545") : "white",
          padding: "10px 14px",
          borderRadius: 12,
          maxWidth: "80%",
          boxShadow: isBot
            ? "0 2px 4px rgba(0,0,0,0.05)"
            : "0 3px 8px rgba(109,190,69,0.35)",
          fontSize: 13,
        }}
      >
        {m.text}
        <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>{m.time}</div>
      </div>
    );
  }

  return (
    <>
      {/* ============================
          CHAT PANEL
      ============================ */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: 90,
            right: 20,
            width: 340,
            height: 480,
          background: isDark ? '#0B1E33' : '#FFFFFF',
backdropFilter: 'none',

            border: `1px solid ${
              isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"
            }`,
            borderRadius: 16,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            display: "flex",
            flexDirection: "column",
            zIndex: 2000,
            overflow: "hidden",
          }}
        >
          {/* HEADER */}
          <div
            style={{
              background: "linear-gradient(135deg, #0B2545 0%, #134074 100%)",
              color: "white",
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img
                src={LoadingLogo}
                alt="Assistant"
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  objectFit: "contain",
                }}
              />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>
                  Assistant Afriquia
                </div>
                <div style={{ fontSize: 11, opacity: 0.9 }}>En ligne</div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "none",
                borderRadius: "50%",
                width: 28,
                height: 28,
                color: "white",
                cursor: "pointer",
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* MESSAGES */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 12,
              background: isDark ? "rgba(0,0,0,0.2)" : "#f8f9fb",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {messages.map((m) => (
              <ChatBubble key={m.id} m={m} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* INPUT */}
          <form
            onSubmit={onSubmit}
            style={{
              padding: 10,
              display: "flex",
              gap: 8,
              background: isDark ? "rgba(255,255,255,0.05)" : "white",
              borderTop: `1px solid ${
                isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"
              }`,
            }}
          >
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tapez votre message…"
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: 20,
                border: `1px solid ${
                  isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"
                }`,
                background: isDark
                  ? "rgba(255,255,255,0.06)"
                  : "rgba(0,0,0,0.03)",
                color: isDark ? "#E9F1FA" : "#0B2545",
                fontSize: 13,
              }}
            />

            <button
              type="submit"
              disabled={!inputValue.trim()}
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: "none",
                background: inputValue.trim() ? "#6DBE45" : "#e2e8f0",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: inputValue.trim() ? "pointer" : "not-allowed",
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* FLOATING BUTTON */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6DBE45 0%, #FFD700 100%)",
          border: "none",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 16px rgba(109,190,69,0.4)",
          cursor: "pointer",
          zIndex: 2000,
        }}
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </>
  );
}
