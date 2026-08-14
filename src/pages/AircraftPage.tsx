import { ArrowRight, CheckCircle2, Gauge, Plane } from "lucide-react";
import { aircraft } from "../content";
import { CTASection, PageHero, SectionHeading } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

export default function AircraftPage() {
  return (
    <SiteShell route="aircraft">
      <PageHero eyebrow="Six airplanes · One training device" headline="A fleet built for progression." subheadline="Learn fundamentals, step into instrument flying, explore modern avionics, and build tailwheel skill without leaving one academy." image="fleet-172-n20079" imageAlt="Celestial Kinetics Cessna 172M N20079 on the ramp" ctaLabel="Find My Training Aircraft" ctaHref="/start-training/" />
      <section className="section fleet-intro">
        <div className="container fleet-intro__grid">
          <SectionHeading eyebrow="More access, more perspective" title="Train across different missions and panels." text="A varied fleet gives students scheduling options and exposes them to more than one aircraft configuration. Your instructor matches the airplane to the lesson, the certificate, and current availability." />
          <div className="fleet-intro__points"><span><Plane aria-hidden="true" /><strong>VFR &amp; IFR</strong><small>Training configurations</small></span><span><Gauge aria-hidden="true" /><strong>Garmin</strong><small>Modern avionics</small></span><span><CheckCircle2 aria-hidden="true" /><strong>PA-12</strong><small>Tailwheel &amp; skis</small></span></div>
        </div>
      </section>
      <section className="fleet-list">
        {aircraft.map((item, index) => (
          <article key={`${item.name}-${item.registration ?? "sim"}`} className={`fleet-item${index % 2 ? " fleet-item--reverse" : ""}`}>
            <div className="fleet-item__image"><ResponsiveImage stem={item.image} alt={item.imageAlt} width={1200} height={850} /></div>
            <div className="fleet-item__copy"><p className="eyebrow eyebrow--light"><span aria-hidden="true" />{item.role}</p><h2>{item.name}</h2>{item.registration && <p className="tail-number">{item.registration}</p>}<ul>{item.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul><a className="text-link text-link--light" href={sitePath("/start-training/")}>Ask about this aircraft<ArrowRight size={18} aria-hidden="true" /></a></div>
          </article>
        ))}
      </section>
      <section className="section section--light fleet-note"><div className="container"><SectionHeading eyebrow="Current fleet snapshot" title="Aircraft are working classrooms." text="Equipment, availability, maintenance status, and assignment can change. Confirm the current aircraft and avionics for your program when you schedule with the academy." align="center" /></div></section>
      <CTASection title="Find the right airplane for the next lesson." text="Tell us your certificate, currency, or skill goal. An instructor can help match the plan to the current fleet." label="Plan My Training" />
    </SiteShell>
  );
}
