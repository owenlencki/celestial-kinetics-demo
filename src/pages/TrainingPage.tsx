import { ArrowRight, BriefcaseBusiness, Heart, RotateCcw } from "lucide-react";
import { programs, trainingCards } from "../content";
import { CTASection, PageHero, ProgramCard, SectionHeading } from "../components/PageSections";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

const pathways = [
  { icon: Heart, title: "Fly for the love of it", text: "Start with a Discovery Flight, then compare Sport Pilot and Private Pilot paths for recreational flying.", href: programs.discovery.path },
  { icon: BriefcaseBusiness, title: "Build a professional path", text: "Progress from Private Pilot through instrument, commercial, and instructor milestones—one certificate at a time.", href: programs.private.path },
  { icon: RotateCcw, title: "Return, refresh, or advance", text: "Plan a flight review, IPC, checkout, tailwheel endorsement, TAA session, or custom proficiency goal.", href: programs.advanced.path },
];

export default function TrainingPage() {
  return (
    <SiteShell route="training">
      <PageHero eyebrow="Flexible Part 61 training at KPCZ" headline="Training for the pilot you want to become." subheadline="Begin with no experience, continue an existing path, or build the precision for your next certificate, rating, or endorsement." image="fleet-172-n20079" imageAlt="Celestial Kinetics Cessna 172M used for flight training" />
      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Start from your goal" title="There is more than one reason to fly." text="The right path depends on the mission: a first solo, weekend travel, a safer instrument toolkit, or a professional cockpit. Choose the closest fit and talk it through with an instructor." align="center" />
          <div className="pathway-grid">
            {pathways.map(({ icon: Icon, ...pathway }) => <article key={pathway.title}><Icon aria-hidden="true" /><h3>{pathway.title}</h3><p>{pathway.text}</p><a href={sitePath(pathway.href)}>Explore this path<ArrowRight size={17} aria-hidden="true" /></a></article>)}
          </div>
        </div>
      </section>
      <section className="section training-programs">
        <div className="container">
          <SectionHeading eyebrow="Flight training programs" title="Make the next milestone clear." text="Every program has a dedicated page with the outcome, requirements, training experience, and questions prospective students ask most often." />
          <div className="program-grid">
            {trainingCards.map((program, index) => <ProgramCard key={program.key} program={program} featured={index === 0 || index === 4} />)}
            <article className="program-card program-card--mosaic"><p className="program-card__eyebrow">Sport Pilot 2.0</p><h3>Sport Pilot &amp; MOSAIC</h3><p>Understand how current MOSAIC rules expand aircraft options, what Sport Pilot privileges still limit, and how the path compares with Private Pilot training.</p><a href={sitePath("/mosaic/")}>Explore Sport Pilot &amp; MOSAIC<ArrowRight size={17} aria-hidden="true" /></a></article>
          </div>
        </div>
      </section>
      <section className="section section--tint cadence-section">
        <div className="container cadence-section__grid">
          <div><SectionHeading eyebrow="Flexibility with a plan" title="Your pace should still have structure." text="Part 61 training can fit around work, school, and family. A clear syllabus, consistent lesson cadence, and visible milestones keep flexibility from becoming drift." /></div>
          <ol>
            <li><span>1</span><div><strong>Set the mission</strong><p>Define the certificate, rating, endorsement, or proficiency goal.</p></div></li>
            <li><span>2</span><div><strong>Choose a realistic rhythm</strong><p>Plan lesson frequency around both retention and real-life availability.</p></div></li>
            <li><span>3</span><div><strong>Review progress often</strong><p>Use milestones to keep the next lesson—and the larger goal—clear.</p></div></li>
          </ol>
        </div>
      </section>
      <CTASection title="Not sure which path fits?" text="Start with your goal, schedule, and current experience. An instructor can help you compare the options without the jargon." label="Talk Through My Training Path" />
    </SiteShell>
  );
}
