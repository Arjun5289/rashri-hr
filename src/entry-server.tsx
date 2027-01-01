import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export { pages, seoForPath, SITE_URL, SITE_NAME, SHARE_IMAGE, organizationData } from "./seo";

export function renderPage(pathname: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}
