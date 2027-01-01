import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { PrototypeApp } from "./PrototypeApp";
import "./prototype.css";

const container = document.getElementById("root");
if (container !== null) {
  createRoot(container).render(
    <StrictMode>
      <PrototypeApp />
    </StrictMode>,
  );
}
