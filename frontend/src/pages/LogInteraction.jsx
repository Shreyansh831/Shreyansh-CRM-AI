import { useState } from "react";
import InteractionForm from "../components/InteractionForm";
import ChatBox from "../components/ChatBox";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function LogInteraction() {
  const [mode, setMode] = useState("form");

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "25px" }}>
          <h2>Log HCP Interaction</h2>

          <div style={{ margin: "20px 0" }}>
            <button onClick={() => setMode("form")}>
              Structured Form
            </button>

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => setMode("chat")}
            >
              AI Chat
            </button>
          </div>

          {mode === "form" ? <InteractionForm /> : <ChatBox />}
        </div>
      </div>
    </div>
  );
}