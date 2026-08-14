import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import { createElement, lazy, StrictMode, Suspense } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { routeFromPath } from "./routes";
import { canonicalForRoute, routeSeo } from "./seo";
import type { ProgramKey, RouteKey } from "./types";
import "./styles.css";
import "./motion.css";

function lazyProgram(programKey: ProgramKey) {
  return lazy(async () => {
    const module = await import("./pages/ProgramPage");
    return { default: () => createElement(module.default, { programKey }) };
  });
}

const pageImports: Record<RouteKey, React.LazyExoticComponent<React.ComponentType>> = {
  home: lazy(() => import("./pages/HomePage")),
  training: lazy(() => import("./pages/TrainingPage")),
  discovery: lazyProgram("discovery"),
  private: lazyProgram("private"),
  instrument: lazyProgram("instrument"),
  commercial: lazyProgram("commercial"),
  instructor: lazyProgram("instructor"),
  tailwheel: lazyProgram("tailwheel"),
  advanced: lazyProgram("advanced"),
  aircraft: lazy(() => import("./pages/AircraftPage")),
  about: lazy(() => import("./pages/AboutPage")),
  mosaic: lazy(() => import("./pages/MosaicPage")),
  events: lazy(() => import("./pages/EventsPage")),
  pilotForADay: lazy(() => import("./pages/PilotForADayPage")),
  contact: lazy(() => import("./pages/ContactPage")),
  start: lazy(() => import("./pages/StartTrainingPage")),
};

function PageSkeleton() {
  return <div className="page-skeleton" aria-label="Loading page"><span /><span /><span /></div>;
}

function updateDevMetadata(route: RouteKey) {
  const marker = document.getElementById("prerender-head");
  if (!marker) return;
  const seo = routeSeo[route];
  document.title = seo.title;
  const description = document.createElement("meta");
  description.name = "description";
  description.content = seo.description;
  document.head.append(description);
  const robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex, nofollow, noarchive";
  document.head.append(robots);
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = canonicalForRoute(route);
  document.head.append(canonical);
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root mount element");
const route = routeFromPath(window.location.pathname);
const prerenderedRoute = root.dataset.route;
if (prerenderedRoute && prerenderedRoute !== route) throw new Error(`Prerendered route ${prerenderedRoute} does not match ${route}.`);
updateDevMetadata(route);
const Page = pageImports[route];
const app = <StrictMode><Suspense fallback={<PageSkeleton />}><Page /></Suspense></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
