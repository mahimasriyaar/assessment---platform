import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TestPage from "./pages/TestPage";
import TestCompleted from "./pages/TestCompleted";

function App() {
  return (
    <Router>
      <Routes>

        {/* Default route */}
        <Route path="/" element={<TestPage />} />

        {/* Test route */}
        <Route path="/test" element={<TestPage />} />

        {/* Completed page */}
        <Route path="/completed" element={<TestCompleted />} />

      </Routes>
    </Router>
  );
}

export default App;