import { Check, MessageSquareText, Phone, PlaneTakeoff } from "lucide-react";
import { business } from "../content";
import { DemoLeadForm, PageHero, SectionHeading } from "../components/PageSections";
import { SiteShell } from "../components/SiteShell";

export default function StartTrainingPage() {
  return (
    <SiteShell route="start">
      <PageHero eyebrow="The first step is a conversation" headline="Start training with a path that fits." subheadline="Tell us what you want flying to make possible. We’ll help turn your goal into a clear, practical next step." image="home-hero" imageAlt="Celestial Kinetics training aircraft at Waupaca Municipal Airport" ctaLabel="Build My Training Request" ctaHref="#training-request" />
      <section id="training-request" className="section start-form-section"><div className="container start-form-section__grid"><div><SectionHeading eyebrow="Start training today" title="Where are you headed?" text="You do not need to know the right certificate name. Share the mission, your experience, and when you want to begin." /><DemoLeadForm /></div><aside><div className="next-step-card"><p className="eyebrow eyebrow--light"><span aria-hidden="true" />What happens next</p><ol><li><span><Check aria-hidden="true" /></span><div><strong>The academy reviews your goal</strong><p>Your experience and intended kind of flying point toward the right first conversation.</p></div></li><li><span><MessageSquareText aria-hidden="true" /></span><div><strong>You talk with an instructor</strong><p>Ask about the training path, aircraft, schedule, current rates, and availability.</p></div></li><li><span><PlaneTakeoff aria-hidden="true" /></span><div><strong>You schedule the right first flight</strong><p>That may be a discovery flight, an initial lesson, a checkout, or a focused proficiency session.</p></div></li></ol></div><div className="direct-contact-card"><Phone aria-hidden="true" /><div><small>Want to talk now?</small><a href={business.phoneHref}>{business.phoneDisplay}</a><span>Call or text the academy</span></div></div></aside></div></section>
      <section className="section section--light reassurance-section"><div className="container reassurance-section__grid"><article><strong>No prior experience?</strong><p>That is a normal place to start. A discovery flight makes the first step tangible.</p></article><article><strong>Already a pilot?</strong><p>Share your certificate, currency, aircraft experience, and the exact skill or milestone you want next.</p></article><article><strong>Not sure what to choose?</strong><p>Start with the mission. An instructor can help compare Sport, Private, instrument, commercial, and custom paths.</p></article></div></section>
    </SiteShell>
  );
}
