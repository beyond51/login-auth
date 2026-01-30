import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Mystoreprovider } from "./Mycontext.jsx";
createRoot(document.getElementById("root")).render(
  <Mystoreprovider>
    <App />
  </Mystoreprovider>,
);
