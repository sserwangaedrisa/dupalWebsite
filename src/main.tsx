import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { CurrencyProvider } from "./lib/currency";
import { FinishProvider } from "./lib/finish";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CurrencyProvider>
      <FinishProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </FinishProvider>
    </CurrencyProvider>
  </StrictMode>,
);
