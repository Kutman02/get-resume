import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import "./app/styles/index.css";
import { installDocumentFonts } from "./document";

const root = document.getElementById("root");
if (!root) throw new Error("В index.html нет элемента #root");

installDocumentFonts();

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
