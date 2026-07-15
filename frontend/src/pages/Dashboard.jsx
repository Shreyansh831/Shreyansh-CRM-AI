import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h1>AI First CRM Dashboard</h1>

          <p>Welcome to AI First CRM HCP Module</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px,1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            {/* Log Interaction */}
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>📝 Log Interaction</h3>

              <p>
                Save HCP interaction details into the CRM database.
              </p>

              <button onClick={() => navigate("/log-interaction")}>
                Open
              </button>
            </div>

            {/* AI Chat */}
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>🤖 AI Chat</h3>

              <p>
                Ask questions to the AI assistant powered by LangGraph.
              </p>

              <button onClick={() => navigate("/ai-chat")}>
                Open
              </button>
            </div>

            {/* Search HCP */}
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <h3>🔍 Search HCP</h3>

              <p>
                Search doctors and view interaction history.
              </p>

              <button onClick={() => navigate("/search-hcp")}>
                Open
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}