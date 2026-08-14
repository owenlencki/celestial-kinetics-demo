import { aircraft, business, programs } from "./content";
import { routePaths } from "./routes";
import { siteUrl } from "./sitePaths";
import type { RouteKey } from "./types";

export const routeSeo: Record<RouteKey, { title: string; description: string }> = {
  home: { title: "Flight Training in Waupaca | Celestial Kinetics", description: "Personalized Part 61 flight training at Waupaca Municipal Airport, from discovery flights and Private Pilot through advanced ratings." },
  training: { title: "Flight Training Programs | Celestial Kinetics", description: "Explore flexible flight training in Waupaca: discovery, private, instrument, commercial, instructor, tailwheel, and custom programs." },
  discovery: { title: "Discovery Flights in Waupaca | Celestial Kinetics", description: "Take a 30-minute discovery flight with a certificated instructor and experience the controls at Waupaca Municipal Airport." },
  private: { title: "Private Pilot Training Waupaca | Celestial Kinetics", description: "Build the skills for a Private Pilot certificate with flexible Part 61 flight training at Waupaca Municipal Airport." },
  instrument: { title: "Instrument Rating Training | Celestial Kinetics", description: "Train for an instrument rating in IFR-equipped Garmin aircraft with Celestial Kinetics at Waupaca Municipal Airport." },
  commercial: { title: "Commercial Pilot Training | Celestial Kinetics", description: "Prepare for the Part 61 Commercial Pilot certificate with precise, scenario-based flight training in Central Wisconsin." },
  instructor: { title: "CFI & CFII Training | Celestial Kinetics", description: "Prepare for CFI or CFII certification with individualized ground, flight, teaching, and practical-test preparation in Waupaca." },
  tailwheel: { title: "Tailwheel Training Wisconsin | Celestial Kinetics", description: "Build tailwheel skills in a Piper PA-12, with seasonal ski-plane flying available when Wisconsin conditions allow." },
  advanced: { title: "Flight Reviews & IPCs | Celestial Kinetics", description: "Schedule a flight review, IPC, TAA session, IFR refresher, aircraft checkout, or custom pilot training in Waupaca." },
  aircraft: { title: "Flight Training Aircraft | Celestial Kinetics", description: "Explore Celestial Kinetics’ six-aircraft training fleet and FAA-approved Gleim simulator at Waupaca Municipal Airport." },
  about: { title: "Flight Instructors in Waupaca | Celestial Kinetics", description: "Meet the Celestial Kinetics instructors and learn about personalized, flexible flight training at Waupaca Municipal Airport." },
  mosaic: { title: "Sport Pilot & MOSAIC Wisconsin | Celestial Kinetics", description: "Understand the Sport Pilot pathway and current MOSAIC rules, then compare training options with Celestial Kinetics in Waupaca." },
  events: { title: "Meet the Pros | Celestial Kinetics", description: "Celestial Kinetics invites Central Wisconsin aviators to learn from working aviation professionals at Waupaca Municipal Airport." },
  pilotForADay: { title: "Pilot for a Day | Celestial Kinetics", description: "Explore the archived Pilot for a Day aviation discovery event from Celestial Kinetics Flight Academy in Waupaca." },
  contact: { title: "Contact Celestial Kinetics | Waupaca Flight School", description: "Call, text, email, or visit Celestial Kinetics Flight Academy at Hangar 17, Waupaca Municipal Airport." },
  start: { title: "Start Flight Training | Celestial Kinetics", description: "Tell Celestial Kinetics where you want flying to take you and take the next step toward training at Waupaca Municipal Airport." },
};

export function canonicalForRoute(route: RouteKey) {
  return siteUrl(routePaths[route]);
}

export function schemasForRoute(route: RouteKey) {
  const base = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "@id": siteUrl("/#academy"),
    name: business.name,
    url: siteUrl(),
    telephone: "+1-715-572-9713",
    email: business.email,
    image: siteUrl("/images/home-hero-1280.webp"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hangar #17, 2601 Runway Drive",
      addressLocality: "Waupaca",
      addressRegion: "WI",
      postalCode: "54981",
      addressCountry: "US",
    },
    sameAs: [business.facebook, business.instagram],
  };

  const schemas: unknown[] = [base];
  const program = route in programs ? programs[route as keyof typeof programs] : undefined;
  if (program) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Course",
      name: program.name,
      description: program.description,
      provider: { "@id": siteUrl("/#academy") },
      url: canonicalForRoute(route),
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: program.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }
  if (route === "aircraft") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Celestial Kinetics training fleet",
      itemListElement: aircraft.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${item.name}${item.registration ? ` ${item.registration}` : ""}`,
      })),
    });
  }
  return schemas;
}
