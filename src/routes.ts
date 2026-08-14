import type { RouteKey } from "./types";
import { stripSiteBase } from "./sitePaths";

export const routePaths: Record<RouteKey, string> = {
  home: "/",
  training: "/training/",
  discovery: "/training/discovery-flight/",
  private: "/training/private-pilot/",
  instrument: "/training/instrument-rating/",
  commercial: "/training/commercial-pilot/",
  instructor: "/training/instructor-training/",
  tailwheel: "/training/tailwheel-training/",
  advanced: "/training/advanced-training/",
  aircraft: "/our-aircraft/",
  about: "/about/",
  mosaic: "/mosaic/",
  events: "/speakers/",
  pilotForADay: "/pilotforaday/",
  contact: "/contact/",
  start: "/start-training/",
};

function normalizePath(pathname: string) {
  const noQuery = stripSiteBase(pathname.split(/[?#]/, 1)[0] || "/");
  if (noQuery === "/index.html") return "/";
  return noQuery === "/" ? "/" : `${noQuery.replace(/\/+$/, "")}/`;
}

export function routeFromPath(pathname: string): RouteKey {
  const normalized = normalizePath(pathname);
  const match = (Object.entries(routePaths) as Array<[RouteKey, string]>).find(([, path]) => path === normalized);
  return match?.[0] ?? "home";
}

export const allRoutes = Object.entries(routePaths) as Array<[RouteKey, string]>;
