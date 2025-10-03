import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WizardPage from "./pages/WizardPage";
import ReportSharePage from "./pages/ReportSharePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WizardPage />} />
        <Route path="/report/:id" element={<ReportSharePage />} />
      </Routes>
    </Router>
  );
}

export default App;
