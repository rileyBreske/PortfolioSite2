import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

/** Skip link, header, main landmark and footer around every page. */
function PageShell({ current, children }) {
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
