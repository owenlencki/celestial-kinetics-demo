import { ArrowLeft, Calendar, CloudSun, GraduationCap, PlaneTakeoff, Users } from "lucide-react";
import { CTASection, PageHero, SectionHeading } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

export default function PilotForADayPage() {
  return (
    <SiteShell route="pilotForADay">
      <PageHero eyebrow="Event archive · May 31, 2026" headline="A day built around the first step." subheadline="Pilot for a Day introduced future hobby and professional pilots to training, aircraft, instructors, and the aviation community." image="hangar" imageAlt="Celestial Kinetics hangar at Waupaca Municipal Airport" ctaLabel="Explore Current Events" ctaHref="/speakers/" />
      <section className="archive-banner"><div className="container"><Calendar aria-hidden="true" /><p><strong>This event has passed.</strong> The page is preserved as an archive of Celestial Kinetics community programming.</p></div></section>
      <section className="section archived-event"><div className="container"><SectionHeading eyebrow="Aviation Discovery Day" title="Sunday, May 31 · 2:00–5:30 PM" text="The structured event helped participants understand what it takes to begin, how training paths differ, and where aviation goals can lead." /><div className="archive-grid"><article><GraduationCap aria-hidden="true" /><h3>Private Pilot ground lesson</h3><p>An introduction to the knowledge and thinking that sit behind the hands-on flying.</p></article><article><Users aria-hidden="true" /><h3>Two kinds of goals</h3><p>Separate conversations for future hobby pilots and those considering professional aviation.</p></article><article><PlaneTakeoff aria-hidden="true" /><h3>Hands-on flight experience</h3><p>A chance to fly with a certificated instructor, dependent on suitable weather.</p></article><article><CloudSun aria-hidden="true" /><h3>Community and Q&amp;A</h3><p>A grill-out and open conversation with instructors and professional pilots.</p></article></div></div></section>
      <section className="section section--light archive-photo"><div className="container archive-photo__grid"><div><ResponsiveImage stem="home-training" alt="Flight training at Celestial Kinetics" width={960} height={720} /></div><div><SectionHeading eyebrow="You do not need to wait for an event" title="The discovery flight is available as your first step." text="Meet an instructor, take the controls during a 30-minute flight, and use the experience to decide what you want to do next." /><a className="button button--navy" href={sitePath("/training/discovery-flight/")}>Explore Discovery Flights</a></div></div></section>
      <p className="container archive-back"><a href={sitePath("/speakers/")}><ArrowLeft size={17} aria-hidden="true" />Back to current events</a></p>
      <CTASection title="Make your own aviation discovery day." text="A single introductory lesson can turn a distant idea into a real training plan." label="Request a Discovery Flight" href="/training/discovery-flight/" />
    </SiteShell>
  );
}
