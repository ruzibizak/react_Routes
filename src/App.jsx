import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Stock from "./stock";
import Timer from "./Timer";

function App() {
  return (
    <Router>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Stock</Link>
        <Link to="/timer">Timer</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Stock />} />
        <Route path="/timer" element={<Timer />} />
      </Routes>
    </Router>
  );
}

export default App;
