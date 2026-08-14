import {
  Compass,
  Gauge,
  GraduationCap,
  Plane,
  RefreshCw,
  Route,
  Snowflake,
} from "lucide-react";
import type { Aircraft, Instructor, Program, ProgramKey } from "./types";

export const business = {
  name: "Celestial Kinetics Flight Academy, LLC",
  shortName: "Celestial Kinetics",
  phoneDisplay: "715-572-9713",
  phoneHref: "tel:+17155729713",
  email: "celestialkinetics@gmail.com",
  schoolAddress: ["Hangar #17", "2601 Runway Drive", "Waupaca, WI 54981"],
  mailingAddress: "E2021 N Westgate Acres Road, Waupaca, WI 54981",
  airport: "Waupaca Municipal Airport — KPCZ",
  facebook: "https://www.facebook.com/Celestial-Kinetics-Flight-Acadamy-LLC-110816921701694",
  instagram: "https://www.instagram.com/flycelestialkinetics/",
};

export const programs: Record<ProgramKey, Program> = {
  discovery: {
    key: "discovery",
    name: "Discovery Flight",
    shortName: "Discovery Flight",
    eyebrow: "Your first flight lesson",
    headline: "Take the controls over Waupaca.",
    summary: "Spend 30 minutes in the air with a certificated flight instructor and experience what flight training actually feels like.",
    description: "A discovery flight is a hands-on introduction to flying. After meeting your instructor and the airplane, you will head into the sky and take the controls under instructor supervision.",
    outcome: "See whether flight training is right for you—or give an aspiring aviator a first flight they will remember.",
    path: "/training/discovery-flight/",
    icon: Compass,
    image: "home-training",
    imageAlt: "Celestial Kinetics student and instructor beside a training aircraft in Waupaca",
    facts: ["30-minute flight", "Fly with a CFI", "No prior experience needed"],
    sections: [
      { title: "Meet your instructor", body: "Start with a simple conversation about your interest in flying and what you would like to experience. Your instructor will introduce the aircraft and answer your questions before departure." },
      { title: "Take the controls", body: "Once airborne, you will have the opportunity to fly under direct instructor supervision. It is a real introductory lesson, designed to make the first step clear and approachable." },
      { title: "Plan what comes next", body: "After landing, talk through recreational, Sport Pilot, Private Pilot, or career-oriented training paths. If you are ready, the academy can help schedule your first lesson." },
    ],
    faq: [
      { question: "Do I need any flying experience?", answer: "No. A discovery flight is designed for someone who has never flown a small airplane. The FAA allows you to begin with an introductory lesson; your instructor manages the flight and lets you take the controls when it is appropriate." },
      { question: "Can I give a discovery flight as a gift?", answer: "Yes. Celestial Kinetics describes discovery flights as a good introduction for future aviators and as a memorable gift. Contact the academy to confirm current scheduling, availability, and purchasing details before making plans." },
      { question: "What if the weather is not suitable?", answer: "Flight lessons depend on safe weather and operating conditions. Your instructor makes the final go-or-no-go decision. If conditions are not suitable, the academy will work with you to find another time." },
    ],
  },
  private: {
    key: "private",
    name: "Private Pilot Training",
    shortName: "Private Pilot",
    eyebrow: "Build your foundation",
    headline: "Earn the freedom to fly.",
    summary: "Build the knowledge, judgment, and stick-and-rudder skills for a Private Pilot certificate through flexible Part 61 training.",
    description: "The Private Pilot certificate is the starting point for recreational flying and the foundation for advanced ratings or a professional aviation path.",
    outcome: "Progress from your first lesson through supervised solo flight, cross-country planning, and practical-test preparation.",
    path: "/training/private-pilot/",
    icon: Plane,
    image: "fleet-172-n20079",
    imageAlt: "Celestial Kinetics Cessna 172M training aircraft N20079",
    facts: ["FAA minimum: 40 flight hours", "Minimum age for certificate: 17", "Train at a flexible pace"],
    sections: [
      { title: "Learn the airplane", body: "Begin with aircraft control, airport operations, radio communication, weather awareness, and sound decision-making. Lessons pair ground knowledge with practical flying from KPCZ." },
      { title: "Fly solo and cross-country", body: "As proficiency grows, your instructor prepares you for supervised solo flight, navigation, night experience, and cross-country operations required by the training rules." },
      { title: "Prepare for the practical test", body: "Training culminates in the aeronautical knowledge test, instructor endorsements, and a practical test with an FAA-designated examiner when you meet the standards." },
    ],
    faq: [
      { question: "How many hours does a Private Pilot certificate take?", answer: "Part 61 rules require at least 40 flight hours, including specified instruction and solo experience. Forty hours is a minimum, not a promised completion time. The FAA reports that many students need more, and the total depends on training frequency and proficiency." },
      { question: "Can I train part-time?", answer: "Yes. Celestial Kinetics offers flexible Part 61 scheduling for students balancing school, work, or other commitments. Consistent lessons usually support better retention, so your instructor can help build a realistic rhythm around your availability." },
      { question: "Do I need a medical certificate before my first lesson?", answer: "You can begin flight lessons before obtaining a student pilot certificate or medical certificate. Those items are generally needed before solo flight, while Sport Pilot rules differ. Discuss your intended pathway early so the correct requirements are clear." },
    ],
  },
  instrument: {
    key: "instrument",
    name: "Instrument Rating",
    shortName: "Instrument Rating",
    eyebrow: "Expand your capability",
    headline: "Fly with greater precision.",
    summary: "Develop the procedures, scan discipline, and judgment required to operate under instrument flight rules and in reduced visibility.",
    description: "An instrument rating builds the precision and decision-making needed to fly by reference to instruments and operate within the IFR system.",
    outcome: "Train in IFR-equipped aircraft with modern Garmin avionics and apply instrument procedures in real-world conditions.",
    path: "/training/instrument-rating/",
    icon: Gauge,
    image: "fleet-cardinal",
    imageAlt: "Celestial Kinetics Cessna Cardinal 177 equipped for instrument training",
    facts: ["Private Pilot certificate required", "50 hours cross-country PIC", "40 hours actual or simulated instrument"],
    sections: [
      { title: "Build a reliable scan", body: "Instrument training strengthens aircraft control, situational awareness, and workload management when outside visual references are limited or unavailable." },
      { title: "Use the IFR system", body: "Learn clearances, departures, enroute procedures, holds, approaches, missed approaches, weather analysis, and the judgment behind a safe instrument flight." },
      { title: "Train across avionics", body: "The academy’s IFR-equipped 172, 150, and 177 expose students to a range of Garmin avionics and automation rather than a single cockpit." },
    ],
    faq: [
      { question: "Can I start here if I earned my Private Pilot certificate elsewhere?", answer: "Yes. Celestial Kinetics accepts pilots who already hold a Private Pilot certificate for instrument training. An instructor can review your experience, currency, and goals before outlining the most useful starting point." },
      { question: "Is a simulator available?", answer: "Yes. The academy lists a Gleim basic aviation training device that is FAA approved. How simulator time applies to your specific training or currency goal depends on the applicable rule and instructor guidance." },
      { question: "Can I complete an instrument proficiency check?", answer: "Yes. Celestial Kinetics offers instrument proficiency checks in your aircraft or one of the school’s suitable airplanes. Contact the academy with your currency status and aircraft details so an instructor can plan the session." },
    ],
  },
  commercial: {
    key: "commercial",
    name: "Commercial Pilot Training",
    shortName: "Commercial Pilot",
    eyebrow: "Advance your aviation path",
    headline: "Train to a professional standard.",
    summary: "Refine aircraft control, planning, and judgment while preparing for the Part 61 Commercial Pilot certificate.",
    description: "A Commercial Pilot certificate allows a pilot to be compensated for certain flying operations and is an important milestone on many professional aviation paths.",
    outcome: "Develop the accuracy and command-level decision-making expected of a commercial applicant while building required aeronautical experience.",
    path: "/training/commercial-pilot/",
    icon: GraduationCap,
    image: "home-base",
    imageAlt: "Aerial view of Waupaca Municipal Airport and Celestial Kinetics training area",
    facts: ["Minimum age: 18", "Part 61 minimum: 250 flight hours", "Complex or TAA experience required"],
    sections: [
      { title: "Refine every maneuver", body: "Commercial training raises the standard for precision, energy management, planning, and aircraft control through advanced maneuvers and practical scenarios." },
      { title: "Build the required experience", body: "Part 61 applicants need specified total, cross-country, night, instrument, solo or pilot-in-command, and complex or technically advanced aircraft experience." },
      { title: "Map the next milestone", body: "The certificate is not an airline job guarantee. Many professional paths continue through instructor ratings, experience building, multi-engine training, and eventually ATP eligibility." },
    ],
    faq: [
      { question: "Is a Commercial Pilot certificate enough to fly for an airline?", answer: "No. A Commercial Pilot certificate is a major professional milestone, but airlines set substantially higher experience requirements. Many pilots continue through instructor ratings, build flight time, and later qualify for a restricted or unrestricted Airline Transport Pilot certificate." },
      { question: "What is TAA training?", answer: "TAA means technically advanced airplane. Celestial Kinetics lists Garmin-equipped aircraft with integrated flight displays, GPS navigation, and autopilot systems. Commercial applicants can use qualifying TAA experience where allowed by the training rules." },
      { question: "Can Celestial Kinetics help with time building?", answer: "Yes. The academy lists time-building among its custom training options. Availability, checkout requirements, aircraft choice, instructor involvement, and current rates should be discussed directly with the school." },
    ],
  },
  instructor: {
    key: "instructor",
    name: "Flight Instructor Training",
    shortName: "CFI / CFII",
    eyebrow: "Learn to teach",
    headline: "Turn proficiency into instruction.",
    summary: "Prepare to explain, demonstrate, evaluate, and teach the knowledge and flight skills future pilots need.",
    description: "CFI and CFII training is tailored to the applicant’s experience and focuses on both instructional knowledge and flight proficiency.",
    outcome: "Build lesson plans, teaching judgment, right-seat proficiency, and practical-test readiness for instructor certification.",
    path: "/training/instructor-training/",
    icon: GraduationCap,
    image: "about-header",
    imageAlt: "Celestial Kinetics instructors and aircraft at Waupaca Municipal Airport",
    facts: ["CFI and CFII training", "Individualized preparation", "Train with active instructors"],
    sections: [
      { title: "Teach, do not just demonstrate", body: "Instructor applicants learn to identify common errors, communicate clearly, manage risk, and turn each maneuver into a structured learning experience." },
      { title: "Build right-seat proficiency", body: "Flight sessions develop accurate demonstrations, confident aircraft control, and the ability to coach while maintaining situational awareness from the instructor position." },
      { title: "Prepare for the checkride", body: "Oral preparation, lesson plans, endorsements, technical knowledge, and scenario-based instruction are integrated around the applicant’s needs." },
    ],
    faq: [
      { question: "Does the academy offer both CFI and CFII training?", answer: "Yes. Celestial Kinetics publicly lists training for both the initial flight instructor certificate and the instrument instructor rating. Your experience and certificate status determine the appropriate sequence and preparation plan." },
      { question: "Is this an accelerated course?", answer: "The academy describes its instructor training as tailored to each applicant. No fixed completion time or accelerated schedule is publicly promised. Contact an instructor to review your readiness and create a plan." },
    ],
  },
  tailwheel: {
    key: "tailwheel",
    name: "Tailwheel & Ski-Plane Training",
    shortName: "Tailwheel / Ski",
    eyebrow: "Hands-on stick-and-rudder flying",
    headline: "Build sharper flying fundamentals.",
    summary: "Train in a classic Piper PA-12 Super Cruiser and, when winter conditions allow, experience flying from skis.",
    description: "Tailwheel training develops precise directional control, energy management, and attentive takeoff and landing technique.",
    outcome: "Work toward a tailwheel endorsement or refresh existing skills in an aircraft that rewards disciplined control inputs.",
    path: "/training/tailwheel-training/",
    icon: Snowflake,
    image: "ski-plane",
    imageAlt: "Celestial Kinetics Piper PA-12 ski plane on snow in Central Wisconsin",
    facts: ["Piper PA-12 Super Cruiser", "Tailwheel endorsement training", "Seasonal ski-plane experience"],
    sections: [
      { title: "Understand the differences", body: "Ground training covers tailwheel aerodynamics, taxi technique, wind correction, directional control, and the habits that keep each phase of flight deliberate." },
      { title: "Fly the airplane precisely", body: "Practice takeoffs, approaches, landings, and go-arounds while learning how small control inputs and changing surface conditions affect the aircraft." },
      { title: "Make winter an asset", body: "Central Wisconsin offers a distinctive seasonal environment. Ski flying is subject to suitable snow, weather, aircraft status, and instructor availability." },
    ],
    faq: [
      { question: "Can I earn a tailwheel endorsement here?", answer: "Yes. Celestial Kinetics offers dual training toward a tailwheel endorsement in its Piper PA-12. The time required is based on proficiency rather than a single promised number of hours." },
      { question: "Is ski-plane training available all winter?", answer: "Ski flying depends on snow cover, weather, runway or surface conditions, aircraft availability, and instructor judgment. Contact the academy for current seasonal conditions before planning a trip." },
    ],
  },
  advanced: {
    key: "advanced",
    name: "Flight Reviews & Custom Training",
    shortName: "Advanced / Custom",
    eyebrow: "Training built around your next objective",
    headline: "Get current. Get confident. Keep growing.",
    summary: "Plan a flight review, IPC, TAA session, IFR refresher, checkout, certificate completion, or another focused training goal.",
    description: "Not every pilot fits a standard course. Celestial Kinetics works with current and returning pilots on focused training in school aircraft or, when appropriate, their own airplane.",
    outcome: "Start with the specific skill, currency requirement, checkout, or certificate objective that brought you back to the airport.",
    path: "/training/advanced-training/",
    icon: RefreshCw,
    image: "fleet-150-n7928f",
    imageAlt: "Celestial Kinetics Cessna 150F equipped with Garmin avionics",
    facts: ["Flight review or IPC", "TAA and IFR refreshers", "Aircraft checkouts and custom plans"],
    sections: [
      { title: "Flight review or IPC", body: "Complete a required flight review, instrument proficiency check, or targeted currency session with an instructor who can adapt the plan to your recent experience." },
      { title: "Modern avionics and TAA", body: "Build proficiency with Garmin navigation, electronic flight instruments, and autopilot systems across several aircraft configurations." },
      { title: "A plan for returning pilots", body: "Rusty-pilot sessions, certificate completion, rental checkouts, time building, and other custom objectives begin with an honest review of experience and goals." },
    ],
    faq: [
      { question: "Can I complete a flight review in my own aircraft?", answer: "Celestial Kinetics states that flight reviews and instrument proficiency checks may be completed in your aircraft or one of the school’s. Aircraft suitability, documents, insurance, and instructor availability should be confirmed in advance." },
      { question: "Can an outside pilot rent an aircraft?", answer: "The academy states that pilots who did not train there may be able to rent after an appropriate checkout. Current requirements, experience minimums, insurance rules, rates, and aircraft availability are not published and should be confirmed directly." },
    ],
  },
};

export const aircraft: Aircraft[] = [
  { name: "Cessna 172M", registration: "N20079", image: "fleet-172-n20079", imageAlt: "Celestial Kinetics Cessna 172M N20079", role: "IFR / TAA training", specs: ["Lycoming O-320-E2D · 150 HP", "Garmin GNX 375", "GI 275 primary flight display", "GFC 500 autopilot with flight director", "GNC 300XL GPS/COM"] },
  { name: "Cessna 150F", registration: "N7928F", image: "fleet-150-n7928f", imageAlt: "Celestial Kinetics Cessna 150F N7928F", role: "IFR training", specs: ["Continental O-200", "Garmin GMA 345 audio panel", "GNC 255A NAV/COM", "GNX 375 GPS/transponder", "GI 275 primary flight display"] },
  { name: "Piper PA-12", registration: "N78702", image: "fleet-pa12", imageAlt: "Celestial Kinetics Piper PA-12 N78702", role: "Tailwheel / ski-plane training", specs: ["Lycoming O-235", "GNC 250 GPS/COM", "Equipped with skis for winter flying"] },
  { name: "1973 Cessna 172M", registration: "N20693", image: "fleet-172-n20693", imageAlt: "Celestial Kinetics 1973 Cessna 172M N20693", role: "VFR training", specs: ["Lycoming O-320 · 150 HP", "Garmin GTX 335 transponder", "TKM MX300 NAV/COM", "VFR panel"] },
  { name: "Cessna Cardinal 177", registration: "N3292T", image: "fleet-cardinal", imageAlt: "Celestial Kinetics Cessna Cardinal 177 N3292T", role: "Cross-country / instrument training", specs: ["180 HP", "Garmin GTN 650", "Garmin GTX 345"] },
  { name: "Cessna 150G", registration: "N8531J", image: "fleet-150-n8531j", imageAlt: "Celestial Kinetics Cessna 150G N8531J", role: "VFR training", specs: ["100 HP", "VFR panel", "Garmin GNC 300XL GPS/COM"] },
  { name: "Gleim BATD", image: "fleet-simulator", imageAlt: "Celestial Kinetics Gleim basic aviation training device", role: "Ground-based instrument practice", specs: ["FAA-approved basic aviation training device"] },
];

export const instructors: Instructor[] = [
  { name: "Kent Sykes", credentials: "ATP, CFI", image: "kent-sykes", imageAlt: "Kent Sykes, Celestial Kinetics flight instructor", summary: "Kent’s connection to flying began at Waupaca Airport as a teenager. His aviation career spans military aircraft maintenance, corporate and charter flying, and flight instruction." },
  { name: "Noah Lencki", credentials: "CFI, CFII, MEI", image: "noah-lencki", imageAlt: "Noah Lencki, Celestial Kinetics flight instructor", summary: "Noah began flight training in 2019, earned commercial and instructor ratings through Fox Valley Technical College, and flies the Phenom 300 in local charter operations." },
  { name: "Zach Rohrbeck", credentials: "CFI, CFII, MEI", image: "zach-rohrbeck", imageAlt: "Zach Rohrbeck, Celestial Kinetics flight instructor", summary: "A Young Eagles flight and EAA AirVenture sparked Zach’s path. He completed private, instrument, commercial, multi-engine, and instructor training in Wisconsin." },
  { name: "Leah Kirsteatter", credentials: "CFI, CFII", image: "leah-kirsteatter", imageAlt: "Leah Kirsteatter, Celestial Kinetics flight instructor", summary: "Leah’s own journey began with a discovery flight at age 21. She trained alongside family before continuing through instrument, commercial, CFI, and CFII ratings." },
  { name: "Riley Voltolina", credentials: "CFI", image: "riley-voltolina", imageAlt: "Riley Voltolina, Celestial Kinetics flight instructor", summary: "Riley moved to Waupaca and completed private, instrument, commercial, and CFI training at Celestial Kinetics before joining the instructor team." },
];

export const trainingCards = Object.values(programs);

export const journey = [
  { label: "Experience", title: "Take a discovery flight", body: "Meet an instructor, see the airplane up close, and take the controls during a 30-minute introductory flight.", href: programs.discovery.path },
  { label: "Choose", title: "Build the right pathway", body: "Compare Sport Pilot, Private Pilot, and career-oriented training around your goals, schedule, and starting point.", href: "/start-training/" },
  { label: "Train", title: "Fly consistently", body: "Pair one-on-one instruction with a varied fleet, real-world weather, and a pace that works with the rest of your life.", href: "/training/" },
  { label: "Advance", title: "Keep going", body: "Add instrument, commercial, instructor, tailwheel, or custom training as your missions and ambitions grow.", href: programs.instrument.path },
];

export const proofPoints = [
  { value: "6", label: "Training aircraft" },
  { value: "5", label: "Instructors listed" },
  { value: "4", label: "Seasons of flying" },
  { value: "KPCZ", label: "Waupaca home base" },
];

export const externalResearch = {
  faaBecomePilot: "https://www.faa.gov/pilots/become/faq",
  faaMosaic: "https://www.faa.gov/aircraft/MOSAIC",
  faaSport: "https://www.faa.gov/licenses_certificates/airmen_certification/sport_pilot",
  eaaStudent: "https://inspire.eaa.org/2026/03/26/a-qa-with-sport-pilot-student-parker-fuller/",
};
