import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PageShell from "../components/layout/PageShell";
import "../styles/tokens.css";
import "../styles/base.css";

/** Renders a page inside the shared shell. Each HTML file has its own entry. */
export function mount(Page, current) {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <PageShell current={current}>
        <Page />
      </PageShell>
    </StrictMode>,
  );
}
