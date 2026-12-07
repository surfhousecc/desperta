import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Volunteers } from "./Volunteers";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <Volunteers />
  </StrictMode>,
);
