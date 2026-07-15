import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function SearchHCP() {
  const [hcpName, setHcpName] = useState("");
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  const [summary, setSummary] = useState("");
  const [followup, setFollowup] = useState("");

  // Search HCP
  const searchHCP = async () => {
    if (!hcpName.trim()) {
      alert("Please enter HCP Name");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Find HCP",
          hcp_name: hcpName,
          specialty: "",
          notes: "",
        }),
      });

      const data = await response.json();

      try {
        const json = JSON.parse(data.reply.replace(/'/g, '"'));

        if (json.status === "success") {
          setResults(json.data);
          setMessage("");
        } else {
          setResults([]);
          setMessage(json.message);
        }
      } catch {
        setMessage(data.reply);
      }
    } catch (error) {
      setMessage("Backend connection failed.");
    }
  };

  // Generate Summary
  const generateSummary = async (notes) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Generate summary",
          hcp_name: "",
          specialty: "",
          notes: notes,
        }),
      });

      const data = await response.json();

      setSummary(data.reply);
    } catch (error) {
      setSummary("Unable to generate summary.");
    }
  };

  // Generate Follow-up
  const generateFollowup = async (notes) => {
    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Follow up recommendation",
          hcp_name: "",
          specialty: "",
          notes: notes,
        }),
      });

      const data = await response.json();

      setFollowup(data.reply);
    } catch (error) {
      setFollowup("Unable to generate follow-up.");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "25px" }}>
          <h2>🔍 Search HCP</h2>

          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Enter HCP Name"
              value={hcpName}
              onChange={(e) => setHcpName(e.target.value)}
              style={{
                width: "300px",
                padding: "10px",
                marginRight: "10px",
              }}
            />

            <button onClick={searchHCP}>
              Search
            </button>
          </div>

          {message && (
            <p style={{ color: "red" }}>
              {message}
            </p>
          )}

          {results.length > 0 && (
            <table
              border="1"
              cellPadding="10"
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "20px",
              }}
            >
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialty</th>
                  <th>Notes</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {results.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.specialty}</td>
                    <td>{item.notes}</td>
                    <td>{item.date}</td>

                    <td>
                      <button
                        onClick={() => generateSummary(item.notes)}
                        style={{
                          marginRight: "10px",
                        }}
                      >
                        Summary
                      </button>

                      <button
                        onClick={() => generateFollowup(item.notes)}
                      >
                        Follow-up
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {summary && (
            <div
              style={{
                marginTop: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                background: "#f8f9fa",
              }}
            >
              <h3>📄 AI Summary</h3>

              <p>{summary}</p>
            </div>
          )}

          {followup && (
            <div
              style={{
                marginTop: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                background: "#f8f9fa",
              }}
            >
              <h3>📅 Follow-up Recommendation</h3>

              <p>{followup}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}