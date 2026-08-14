import { ArrowRight, BookOpen, CalendarDays, PlaneTakeoff, Snowflake } from "lucide-react";
import { business, externalResearch, journey, programs, proofPoints, trainingCards } from "../content";
import { CTASection, PageHero, ProgramCard, SectionHeading, SourceLink, SplitFeature } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

export default function HomePage() {
  return (
    <SiteShell route="home">
      <PageHero
        eyebrow="Part 61 training · Waupaca, Wisconsin"
        headline="Personalized Flight Training in Waupaca"
        subheadline="From your first discovery flight to advanced ratings, train at KPCZ with a flexible pathway and a six-aircraft fleet."
        image="home-hero"
        imageAlt="Two Celestial Kinetics training aircraft outside the hangar at Waupaca Municipal Airport"
        position="center 55%"
      />

      <section className="proof-bar" aria-label="Academy at a glance">
        <div className="container proof-bar__inner">
          {proofPoints.map((point) => <div key={point.label}><strong>{point.value}</strong><span>{point.label}</span></div>)}
        </div>
      </section>

      <section className="section section--light first-step">
        <div className="container first-step__grid">
          <div className="first-step__card">
            <div className="first-step__image"><ResponsiveImage stem="home-training" alt="Student and instructor preparing for a flight lesson at Celestial Kinetics" width={960} height={720} /></div>
            <div className="first-step__badge"><PlaneTakeoff aria-hidden="true" /><span><strong>30 minutes</strong> in the air</span></div>
          </div>
          <div>
            <SectionHeading eyebrow="The clearest first step" title="See what flying feels like." text="A discovery flight replaces guesswork with experience. Meet a certificated flight instructor, get to know the airplane, and take the controls under supervision." />
            <ul className="check-list">
              <li>No aviation background required</li>
              <li>A real introductory flight lesson—not a sales presentation</li>
              <li>Time afterward to compare training paths</li>
            </ul>
            <a className="button button--navy" href={sitePath(programs.discovery.path)}>Explore the Discovery Flight<ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <div className="container">
          <SectionHeading eyebrow="A clear path forward" title="From curious to capable." text="Flight training can look complicated from the outside. The path becomes manageable when the next milestone is always clear." />
          <div className="journey-grid">
            {journey.map((step, index) => (
              <article key={step.title} className="journey-card">
                <div className="journey-card__top"><span>{step.label}</span><small>0{index + 1}</small></div>
                <h3>{step.title}</h3><p>{step.body}</p><a href={sitePath(step.href)} aria-label={`Learn about ${step.title}`}><ArrowRight aria-hidden="true" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint programs-preview">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="Training built around the pilot" title="Choose your next milestone." text="Start at the beginning, add a rating, return after time away, or sharpen a specific skill." />
            <a className="text-link" href={sitePath("/training/")}>View all training<ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <div className="program-grid program-grid--home">
            {trainingCards.slice(0, 6).map((program, index) => <ProgramCard key={program.key} program={program} featured={index === 0 || index === 3} />)}
          </div>
        </div>
      </section>

      <SplitFeature
        eyebrow="A fleet with range"
        title="Learn more than one cockpit."
        text="Six airplanes and an FAA-approved training device give students experience across VFR and IFR panels, Garmin avionics, autopilot, tailwheel flying, and different aircraft missions."
        image="fleet-172-n20079"
        imageAlt="Celestial Kinetics Cessna 172M N20079 at Waupaca Municipal Airport"
        href="/our-aircraft/"
        linkLabel="Explore the full fleet"
      >
        <div className="split-stat-row"><span><strong>6</strong> airplanes</span><span><strong>1</strong> simulator</span><span><strong>1</strong> home base</span></div>
      </SplitFeature>

      <section className="section student-story">
        <div className="container student-story__grid">
          <div className="student-story__mark" aria-hidden="true">“</div>
          <div>
            <p className="eyebrow"><span aria-hidden="true" />An independent student perspective</p>
            <h2>A discovery flight can change the direction of a life.</h2>
            <p>EAA profiled a current Celestial Kinetics Sport Pilot student in March 2026. His pathway began with a discovery flight and continued in an environment he described as relaxed and low pressure while still focused on doing things well.</p>
            <SourceLink href={externalResearch.eaaStudent}>Read the student Q&amp;A at EAA</SourceLink>
          </div>
          <div className="student-story__aside"><BookOpen aria-hidden="true" /><p>Real student story<br /><span>Published by EAA</span></p></div>
        </div>
      </section>

      <section className="section specialty-section">
        <div className="container">
          <SectionHeading eyebrow="Distinctive training in Central Wisconsin" title="Make the seasons part of the syllabus." text="Real-world flying at KPCZ brings changing weather, varied surfaces, and training opportunities that are difficult to reproduce in one climate or one cockpit." align="center" />
          <div className="specialty-grid">
            <article className="image-feature-card">
              <ResponsiveImage stem="ski-plane" alt="Piper PA-12 on skis during winter flight training in Wisconsin" width={1200} height={675} />
              <div><Snowflake aria-hidden="true" /><p>Seasonal skill building</p><h3>Tailwheel &amp; Ski-Plane Training</h3><a href={sitePath(programs.tailwheel.path)}>Explore the PA-12 experience<ArrowRight size={17} aria-hidden="true" /></a></div>
            </article>
            <article className="image-feature-card">
              <ResponsiveImage stem="mosaic-aerial" alt="Celestial Kinetics aircraft flying over Central Wisconsin" width={1200} height={675} />
              <div><CalendarDays aria-hidden="true" /><p>A current path into aviation</p><h3>Sport Pilot &amp; MOSAIC</h3><a href={sitePath("/mosaic/")}>Compare the pathways<ArrowRight size={17} aria-hidden="true" /></a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section gallery-preview">
        <div className="container section-heading-row">
          <SectionHeading eyebrow="Life at KPCZ" title="The work, weather, and wonder of flying." />
          <a className="text-link" href={business.instagram} target="_blank" rel="noreferrer">Follow on Instagram<ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="gallery-ribbon" aria-label="Celestial Kinetics photo gallery">
          {["01", "03", "07", "11", "16", "22"].map((item, index) => (
            <picture key={item}><source type="image/avif" srcSet={sitePath(`/images/gallery-${item}.avif`)} /><img src={sitePath(`/images/gallery-${item}.webp`)} alt={`Celestial Kinetics flight training moment ${index + 1}`} width="900" height="700" loading="lazy" /></picture>
          ))}
        </div>
      </section>

      <CTASection />
    </SiteShell>
  );
}
