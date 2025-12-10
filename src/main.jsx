import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";   // Import your main component
import "./index.css";           // optional CSS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
