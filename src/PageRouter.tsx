import type { ComponentType } from "react";
import AboutPage from "./pages/AboutPage";
import AircraftPage from "./pages/AircraftPage";
import ContactPage from "./pages/ContactPage";
import EventsPage from "./pages/EventsPage";
import HomePage from "./pages/HomePage";
import MosaicPage from "./pages/MosaicPage";
import PilotForADayPage from "./pages/PilotForADayPage";
import ProgramPage from "./pages/ProgramPage";
import StartTrainingPage from "./pages/StartTrainingPage";
import TrainingPage from "./pages/TrainingPage";
import type { ProgramKey, RouteKey } from "./types";

const programRoutes = new Set<RouteKey>(["discovery", "private", "instrument", "commercial", "instructor", "tailwheel", "advanced"]);

export function staticPageForRoute(route: RouteKey) {
  if (programRoutes.has(route)) return <ProgramPage programKey={route as ProgramKey} />;
  const pages: Partial<Record<RouteKey, ComponentType>> = {
    home: HomePage,
    training: TrainingPage,
    aircraft: AircraftPage,
    about: AboutPage,
    mosaic: MosaicPage,
    events: EventsPage,
    pilotForADay: PilotForADayPage,
    contact: ContactPage,
    start: StartTrainingPage,
  };
  const Page = pages[route] ?? HomePage;
  return <Page />;
}
