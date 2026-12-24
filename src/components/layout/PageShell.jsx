import { useLayoutEffect } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

/** Skip link, header, main landmark and footer around every page. */
function PageShell({ current, children }) {
  // The browser looks for the #section in a link before React has rendered it,
  // so finish the jump here. Reloads and Back keep their own scroll position.
  useLayoutEffect(() => {
    const [entry] = performance.getEntriesByType("navigation");
    if (!location.hash || (entry && entry.type !== "navigate")) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader current={current} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export default PageShell;
