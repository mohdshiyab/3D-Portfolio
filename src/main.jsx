import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./index.css";
createRoot(document.querySelector("#root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
import "./exhibition.css";
import "./v5.css";
import "./turntable.css";
import "./studio.css";
import "./spectrum.css";
