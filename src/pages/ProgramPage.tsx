import { ArrowRight, CloudSun, Map, Radio } from "lucide-react";
import { programs, trainingCards } from "../content";
import { CTASection, FactsBar, FAQ, PageHero, ProgramCard, SectionHeading } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";
import type { ProgramKey, RouteKey } from "../types";

export default function ProgramPage({ programKey }: { programKey: ProgramKey }) {
  const program = programs[programKey];
  const related = trainingCards.filter((item) => item.key !== programKey).slice(programKey === "advanced" ? 0 : 1, programKey === "advanced" ? 3 : 4);
  return (
    <SiteShell route={programKey as RouteKey}>
      <PageHero eyebrow={program.eyebrow} headline={program.headline} subheadline={program.summary} image={program.image} imageAlt={program.imageAlt} ctaLabel={programKey === "discovery" ? "Request My Discovery Flight" : "Start This Training Path"} />
      <FactsBar items={program.facts} />
      <section className="section program-intro">
        <div className="container program-intro__grid">
          <div><SectionHeading eyebrow="The outcome" title={program.description} text={program.outcome} /><a className="text-link" href={sitePath("/start-training/")}>Ask an instructor about this program<ArrowRight size={18} aria-hidden="true" /></a></div>
          <div className="program-intro__image"><ResponsiveImage stem={program.image} alt={program.imageAlt} widths={program.image === "home-base" ? [720, 1280, 1920] : undefined} width={1200} height={900} /></div>
        </div>
      </section>
      <section className="section section--tint process-section">
        <div className="container">
          <SectionHeading eyebrow="What the training builds" title="A practical path, one skill at a time." />
          <div className="process-grid">
            {program.sections.map((section, index) => <article key={section.title}><span>0{index + 1}</span><h3>{section.title}</h3><p>{section.body}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section kpcz-section">
        <div className="container kpcz-section__grid">
          <div className="kpcz-section__image"><ResponsiveImage stem="home-base" alt="Aerial view of Waupaca Municipal Airport, KPCZ" widths={[720, 1280, 1920]} width={1600} height={900} /></div>
          <div>
            <SectionHeading eyebrow="Train from KPCZ" title="A real-world classroom in Central Wisconsin." text="Waupaca Municipal Airport gives students a practical home base for learning radio work, weather decisions, cross-country planning, and four-season operations." />
            <ul className="icon-list"><li><CloudSun aria-hidden="true" /><div><strong>Four seasons</strong><span>Build judgment through changing Wisconsin conditions.</span></div></li><li><Radio aria-hidden="true" /><div><strong>Practical airport operations</strong><span>Develop clear habits and confident communication.</span></div></li><li><Map aria-hidden="true" /><div><strong>Cross-country access</strong><span>Use Central Wisconsin as the launch point for purposeful training flights.</span></div></li></ul>
          </div>
        </div>
      </section>
      <section className="section section--light faq-section">
        <div className="container faq-section__grid"><SectionHeading eyebrow="Questions before the first lesson" title={`About ${program.shortName}`} text="Straight answers make it easier to decide whether this is the right next milestone." /><FAQ items={program.faq} /></div>
      </section>
      <section className="section related-section">
        <div className="container"><SectionHeading eyebrow="Keep exploring" title="Other training paths" /><div className="program-grid program-grid--related">{related.map((item) => <ProgramCard key={item.key} program={item} />)}</div></div>
      </section>
      <CTASection title={programKey === "discovery" ? "Ready to take the controls?" : `Ready to begin ${program.shortName}?`} text="Tell us about your experience, availability, and goal. We’ll help you identify the most useful next step." />
    </SiteShell>
  );
}
