import { renderToString } from "react-dom/server";
import { staticPageForRoute } from "./PageRouter";
import { routeFromPath } from "./routes";
import { routeSeo, schemasForRoute } from "./seo";

export function renderRoute(pathname: string) {
  const route = routeFromPath(pathname);
  return {
    route,
    appHtml: renderToString(staticPageForRoute(route)),
    seo: routeSeo[route],
    schemas: schemasForRoute(route),
  };
}
