import { ArrowRight, BadgeCheck, HeartHandshake, Users } from "lucide-react";
import { externalResearch, instructors } from "../content";
import { CTASection, PageHero, SectionHeading, SourceLink } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

export default function AboutPage() {
  return (
    <SiteShell route="about">
      <PageHero eyebrow="Meet the people behind the training" headline="Instructors who remember the first spark." subheadline="Every instructor’s story started somewhere—from a discovery flight or Young Eagles ride to a childhood spent around Waupaca Airport." image="about-header" imageAlt="Celestial Kinetics instructors and training aircraft at Waupaca Municipal Airport" ctaLabel="Talk to an Instructor" />
      <section className="section about-story">
        <div className="container about-story__grid">
          <div><SectionHeading eyebrow="Personalized by design" title="Serious training without the academy pressure." text="Celestial Kinetics pairs flexible Part 61 training with access to multiple instructors and aircraft. The objective is not to force every student into one timeline—it is to make each lesson purposeful and keep the larger path visible." /></div>
          <div className="principle-grid"><article><Users aria-hidden="true" /><h3>More than one instructor</h3><p>A team creates teaching perspective and can help protect training continuity when schedules change.</p></article><article><BadgeCheck aria-hidden="true" /><h3>Working aviation experience</h3><p>The published team includes ATP, CFI, CFII, and MEI credentials, with experience across instruction, charter, corporate, and military aviation.</p></article><article><HeartHandshake aria-hidden="true" /><h3>A welcoming first step</h3><p>Several instructors began with the same first experiences the academy now offers new students.</p></article></div>
        </div>
      </section>
      <section className="section section--tint team-section">
        <div className="container"><SectionHeading eyebrow="Your instructor matters" title="Meet the team." text="The right fit can shape the entire training experience. Read the backgrounds, then talk with the academy about availability and learning style." />
          <div className="team-grid">
            {instructors.map((instructor, index) => <article key={instructor.name} className={index === 0 ? "team-card team-card--lead" : "team-card"}><div className="team-card__image"><ResponsiveImage stem={instructor.image} alt={instructor.imageAlt} widths={[480, 720]} width={720} height={850} sizes="(max-width: 700px) 100vw, 33vw" /></div><div><p>{instructor.credentials}</p><h3>{instructor.name}</h3><span>{instructor.summary}</span></div></article>)}
          </div>
        </div>
      </section>
      <section className="section independent-story"><div className="container independent-story__grid"><div><p className="eyebrow"><span aria-hidden="true" />Outside perspective</p><h2>EAA followed one student from first flight to Sport Pilot training.</h2><p>The March 2026 profile offers an independent view of what it feels like to start at Celestial Kinetics—and why a low-pressure discovery flight can be a meaningful entry point.</p><SourceLink href={externalResearch.eaaStudent}>Read the profile at EAA</SourceLink></div><div className="independent-story__image"><ResponsiveImage stem="home-training" alt="A student training with Celestial Kinetics" width={960} height={720} /></div></div></section>
      <section className="section section--light base-callout"><div className="container base-callout__grid"><div><ResponsiveImage stem="hangar" alt="Celestial Kinetics hangar at Waupaca Municipal Airport" width={1200} height={900} /></div><div><SectionHeading eyebrow="Come meet us" title="Hangar 17 at Waupaca Airport." text="See the aircraft, meet an instructor, and make the first conversation concrete. Enter through the pedestrian gate on the west side of the parking lot, then look for the hangar marked “Learn to Fly.”" /><a className="text-link" href={sitePath("/contact/")}>Get directions and contact details<ArrowRight size={18} aria-hidden="true" /></a></div></div></section>
      <CTASection title="Find an instructor who fits your path." text="Tell us how you learn, where you are starting, and what you want flying to make possible." label="Start the Conversation" />
    </SiteShell>
  );
}
