import { ArrowRight, Check, Info, Moon, Plane, Users, Wind } from "lucide-react";
import { externalResearch } from "../content";
import { CTASection, PageHero, SectionHeading, SourceLink } from "../components/PageSections";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { SiteShell } from "../components/SiteShell";
import { sitePath } from "../sitePaths";

export default function MosaicPage() {
  return (
    <SiteShell route="mosaic">
      <PageHero eyebrow="Sport Pilot 2.0 · Current as of August 13, 2026" headline="MOSAIC opens more ways to fly." subheadline="Expanded aircraft eligibility gives Sport Pilots more options—but the right certificate still depends on the mission you want to fly." image="mosaic-aerial" imageAlt="Celestial Kinetics aircraft flying over Wisconsin" ctaLabel="Compare My Pilot Path" />
      <section className="section mosaic-intro"><div className="container mosaic-intro__grid"><div><SectionHeading eyebrow="What changed" title="More capable aircraft. The same need for clear training." text="The FAA’s MOSAIC final rule expanded the aircraft that may qualify for Sport Pilot operations. The Sport Pilot and maintenance changes took effect October 22, 2025; light-sport category certification changes took effect July 24, 2026." /><div className="source-row"><SourceLink href={externalResearch.faaMosaic}>FAA MOSAIC overview</SourceLink><SourceLink href={externalResearch.faaSport}>FAA Sport Pilot guidance</SourceLink></div></div><div className="mosaic-intro__image"><ResponsiveImage stem="fleet-150-n7928f" alt="Celestial Kinetics Cessna 150F, an example of the expanded aircraft choices considered under MOSAIC" width={1200} height={900} /></div></div></section>
      <section className="section section--tint mosaic-changes"><div className="container"><SectionHeading eyebrow="What MOSAIC can expand" title="More options—without erasing the limits." text="Training and endorsements determine what you may do. Aircraft eligibility must be confirmed for the individual model and configuration." />
        <div className="change-grid"><article><Plane aria-hidden="true" /><h3>Broader aircraft eligibility</h3><p>Some common four-seat airplanes can meet the rule’s performance-based definition, expanding beyond the former light-sport category.</p></article><article><Wind aria-hidden="true" /><h3>Additional aircraft features</h3><p>Retractable gear and controllable propellers may be used after receiving the required training and logbook endorsements.</p></article><article><Moon aria-hidden="true" /><h3>Night operations—with conditions</h3><p>Night flight requires specific training and endorsement plus BasicMed or an appropriate medical certificate. It is not automatic.</p></article><article><Users aria-hidden="true" /><h3>Two occupants remain the limit</h3><p>A qualifying airplane may have four seats, but a Sport Pilot remains limited to carrying one passenger.</p></article></div>
      </div></section>
      <section className="section pathway-compare"><div className="container"><SectionHeading eyebrow="Choose by mission, not by slogan" title="Sport Pilot or Private Pilot?" text="Sport Pilot may be a strong fit for daytime recreational flying. Private Pilot generally supports broader aircraft, passenger, and operating goals." />
        <div className="comparison-table" role="table" aria-label="Sport Pilot and Private Pilot overview"><div className="comparison-table__head" role="row"><span role="columnheader">Consideration</span><strong role="columnheader">Sport Pilot</strong><strong role="columnheader">Private Pilot</strong></div>{[
          ["FAA minimum flight time", "20 hours", "40 hours under Part 61"],
          ["Passengers", "One passenger", "More than one, aircraft permitting"],
          ["Flying conditions", "VFR; night only with added requirements", "VFR; instrument flight after adding a rating"],
          ["Medical path", "Driver’s license path may apply", "FAA medical or BasicMed path generally applies"],
          ["Best fit", "Focused recreational mission", "Broader personal and advanced-training foundation"],
        ].map((row) => <div role="row" key={row[0]}><span role="cell">{row[0]}</span><span role="cell"><Check size={16} aria-hidden="true" />{row[1]}</span><span role="cell"><Check size={16} aria-hidden="true" />{row[2]}</span></div>)}</div>
        <div className="accuracy-note"><Info aria-hidden="true" /><p><strong>Eligibility is aircraft-specific.</strong> Celestial Kinetics can discuss aircraft in its fleet that may fit Sport Pilot operations, but the aircraft’s certification records and the pilot’s privileges control. This concept does not claim every aircraft is eligible.</p></div>
      </div></section>
      <section className="section section--light mosaic-next"><div className="container mosaic-next__grid"><div><ResponsiveImage stem="mosaic-aerial" alt="Training aircraft over Central Wisconsin" width={1200} height={675} /></div><div><SectionHeading eyebrow="Make the rule personal" title="Start with the kind of flying you want to do." text="Cross-country travel, passengers, night flying, future instrument training, medical eligibility, time, and budget all affect the better starting certificate." /><a className="button button--navy" href={sitePath("/start-training/")}>Compare My Options<ArrowRight size={18} aria-hidden="true" /></a></div></div></section>
      <CTASection title="Let the mission choose the certificate." text="Talk with an instructor about Sport Pilot, Private Pilot, aircraft eligibility, and the path that fits your real flying goals." label="Compare My Training Paths" />
    </SiteShell>
  );
}
