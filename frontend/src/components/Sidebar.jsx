import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>AI CRM</h2>

      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <Link
          to="/dashboard"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          🏠 Dashboard
        </Link>

        <Link
          to="/log-interaction"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          📝 Log Interaction
        </Link>

        <Link
          to="/ai-chat"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          🤖 AI Chat
        </Link>

        <Link
          to="/search-hcp"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          🔍 Search HCP
        </Link>
      </nav>
    </div>
  );
}