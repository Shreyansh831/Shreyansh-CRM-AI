import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LogInteraction from "./pages/LogInteraction";
import AIChat from "./pages/AIChat";
import SearchHCP from "./pages/SearchHCP";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Log Interaction */}
        <Route
          path="/log-interaction"
          element={<LogInteraction />}
        />

        {/* AI Chat */}
        <Route
          path="/ai-chat"
          element={<AIChat />}
        />

        {/* Search HCP */}
        <Route
          path="/search-hcp"
          element={<SearchHCP />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;