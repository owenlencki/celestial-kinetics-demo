import { ArrowUpRight, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import { business } from "../content";
import { DemoLeadForm, PageHero, SectionHeading } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";

export default function ContactPage() {
  return (
    <SiteShell route="contact">
      <PageHero eyebrow="Call, text, email, or visit" headline="Let’s talk about where flying could take you." subheadline="Bring your questions, goals, schedule, and current experience. The first conversation should make the next step easier to see." image="contact-hero" imageAlt="View from a Celestial Kinetics training aircraft over Central Wisconsin" ctaLabel="Start My Training Request" ctaHref="#contact-form" />
      <section className="section contact-options"><div className="container"><SectionHeading eyebrow="Choose the easiest way" title="Reach the academy directly." /><div className="contact-option-grid"><a href={business.phoneHref}><Phone aria-hidden="true" /><span><small>Call or text</small><strong>{business.phoneDisplay}</strong></span><ArrowUpRight aria-hidden="true" /></a><a href={`mailto:${business.email}`}><Mail aria-hidden="true" /><span><small>Email</small><strong>{business.email}</strong></span><ArrowUpRight aria-hidden="true" /></a><a href="#visit"><MapPin aria-hidden="true" /><span><small>Visit</small><strong>Hangar #17 · KPCZ</strong></span><ArrowUpRight aria-hidden="true" /></a></div></div></section>
      <section id="contact-form" className="section section--tint contact-form-section"><div className="container contact-form-section__grid"><div><SectionHeading eyebrow="Start the conversation" title="Tell us what brought you to the runway." text="A few details help the academy understand your starting point. If you are not sure which program fits, choose “I’m not sure yet.”" /><div className="contact-promise"><MessageSquareText aria-hidden="true" /><p><strong>Prefer a real conversation?</strong><br />Call or text {business.phoneDisplay}.</p></div></div><DemoLeadForm compact /></div></section>
      <section id="visit" className="section visit-section"><div className="container visit-section__grid"><div className="visit-section__image"><ResponsiveImage stem="hangar" alt="Celestial Kinetics Hangar 17 at Waupaca Municipal Airport" width={1200} height={900} /></div><div><SectionHeading eyebrow="Come meet us" title="Hangar 17 at Waupaca Municipal Airport." text="Enter through the pedestrian gate on the west side of the parking lot, then proceed to the hangar marked with the “Learn to Fly” sign. Please contact the academy before visiting so someone can meet you." /><address>{business.schoolAddress.map((line) => <span key={line}>{line}</span>)}</address><a className="button button--navy" href="https://www.google.com/maps/search/?api=1&query=2601+Runway+Drive+Waupaca+WI+54981" target="_blank" rel="noreferrer">Open in Maps<ArrowUpRight size={18} aria-hidden="true" /></a></div></div></section>
    </SiteShell>
  );
}
