import { ArrowRight, Check, ChevronRight, ExternalLink, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { sitePath } from "../sitePaths";
import type { Program } from "../types";
import { ResponsiveImage } from "./ResponsiveImage";

export function PageHero({
  eyebrow,
  headline,
  subheadline,
  ctaLabel = "Start Training Today",
  ctaHref = "/start-training/",
  image,
  imageAlt,
  position = "center",
}: {
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  position?: string;
}) {
  const heroWidths = ["home-hero", "home-base", "contact-hero"].includes(image)
    ? [720, 1280, 1920]
    : [640, 960, 1280];
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>
          <h1>{headline}</h1>
          <p className="hero-lede">{subheadline}</p>
          <a className="button button--gold button--large" href={sitePath(ctaHref)}>{ctaLabel}<ArrowRight size={19} aria-hidden="true" /></a>
        </div>
        <div className="page-hero__visual" style={{ "--image-position": position } as React.CSSProperties}>
          <ResponsiveImage stem={image} alt={imageAlt} widths={heroWidths} width={1200} height={900} sizes="(max-width: 760px) 100vw, 55vw" eager />
          <div className="runway-mark" aria-hidden="true"><span>KPCZ</span></div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, align = "left" }: { eyebrow?: string; title: string; text?: string; align?: "left" | "center" }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function ProgramCard({ program, featured = false }: { program: Program; featured?: boolean }) {
  const Icon = program.icon;
  return (
    <article className={`program-card${featured ? " program-card--featured" : ""}`}>
      <div className="program-card__icon"><Icon aria-hidden="true" /></div>
      <p className="program-card__eyebrow">{program.eyebrow}</p>
      <h3>{program.shortName}</h3>
      <p>{program.description}</p>
      <a href={sitePath(program.path)}>Explore {program.shortName}<ChevronRight size={17} aria-hidden="true" /></a>
    </article>
  );
}

export function SplitFeature({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  href,
  linkLabel,
  reverse = false,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  href?: string;
  linkLabel?: string;
  reverse?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`split-feature${reverse ? " split-feature--reverse" : ""}`}>
      <div className="split-feature__image">
        <ResponsiveImage stem={image} alt={imageAlt} width={1200} height={900} />
      </div>
      <div className="split-feature__copy">
        <div>
          <p className="eyebrow eyebrow--light"><span aria-hidden="true" />{eyebrow}</p>
          <h2>{title}</h2>
          <p>{text}</p>
          {children}
          {href && linkLabel && <a className="text-link text-link--light" href={sitePath(href)}>{linkLabel}<ArrowRight size={18} aria-hidden="true" /></a>}
        </div>
      </div>
    </section>
  );
}

export function CTASection({ title = "Your runway starts here.", text = "Tell us where you want flying to take you. We’ll help make the first step clear.", label = "Start Training Today", href = "/start-training/" }: { title?: string; text?: string; label?: string; href?: string }) {
  return (
    <section className="cta-section">
      <div className="container cta-section__inner">
        <div><p className="eyebrow eyebrow--light"><span aria-hidden="true" />Ready when you are</p><h2>{title}</h2><p>{text}</p></div>
        <a className="button button--gold button--large" href={sitePath(href)}>{label}<ArrowRight size={19} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export function FactsBar({ items }: { items: string[] }) {
  return (
    <div className="facts-bar">
      <div className="container facts-bar__inner">
        {items.map((item) => <span key={item}><Check size={17} aria-hidden="true" />{item}</span>)}
      </div>
    </div>
  );
}

export function FAQ({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <details key={item.question} open={index === 0}>
          <summary>{item.question}<span aria-hidden="true">+</span></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function DemoLeadForm({ compact = false }: { compact?: boolean }) {
  const [complete, setComplete] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const required = ["name", "email", "phone", "interest"];
    const nextErrors: Record<string, string> = {};
    required.forEach((field) => {
      if (!String(form.get(field) ?? "").trim()) nextErrors[field] = "Please complete this field.";
    });
    const email = String(form.get("email") ?? "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setComplete(true);
      return;
    }
    window.requestAnimationFrame(() => formElement.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
  }

  if (complete) {
    return (
      <div className="form-success" role="status">
        <span><Check aria-hidden="true" /></span>
        <h2>Thanks—your next step is mapped.</h2>
        <p>This local concept form does not send data. In the production site, this inquiry would route directly to Celestial Kinetics for follow-up.</p>
        <a className="button button--navy" href="tel:+17155729713">Call or text 715-572-9713</a>
      </div>
    );
  }

  return (
    <form className={`lead-form${compact ? " lead-form--compact" : ""}`} onSubmit={submit} aria-label="Flight training request" noValidate>
      <div className="field">
        <label htmlFor={compact ? "compact-name" : "lead-name"}>Your name</label>
        <input id={compact ? "compact-name" : "lead-name"} name="name" type="text" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
        {errors.name && <span id="name-error" className="field-error" role="alert">{errors.name}</span>}
      </div>
      <div className="field-grid">
        <div className="field">
          <label htmlFor={compact ? "compact-email" : "lead-email"}>Email</label>
          <input id={compact ? "compact-email" : "lead-email"} name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <span id="email-error" className="field-error" role="alert">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor={compact ? "compact-phone" : "lead-phone"}>Phone</label>
          <input id={compact ? "compact-phone" : "lead-phone"} name="phone" type="tel" autoComplete="tel" inputMode="tel" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {errors.phone && <span id="phone-error" className="field-error" role="alert">{errors.phone}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor={compact ? "compact-interest" : "lead-interest"}>What are you interested in?</label>
        <select id={compact ? "compact-interest" : "lead-interest"} name="interest" defaultValue="" required aria-invalid={Boolean(errors.interest)} aria-describedby={errors.interest ? "interest-error" : undefined}>
          <option value="" disabled>Choose a training path</option>
          <option>Discovery Flight</option><option>Sport Pilot</option><option>Private Pilot</option><option>Instrument Rating</option><option>Commercial Pilot</option><option>Instructor Training</option><option>Tailwheel / Ski Plane</option><option>Flight Review / IPC / Custom</option><option>I’m not sure yet</option>
        </select>
        {errors.interest && <span id="interest-error" className="field-error" role="alert">{errors.interest}</span>}
      </div>
      {!compact && <div className="field"><label htmlFor="lead-timeframe">When would you like to begin?</label><select id="lead-timeframe" name="timeframe" defaultValue=""><option value="">Choose a timeframe (optional)</option><option>As soon as possible</option><option>Within 30 days</option><option>Within 3 months</option><option>Just exploring</option></select></div>}
      <button className="button button--gold button--large" type="submit">Send My Training Request<Send size={18} aria-hidden="true" /></button>
      <p className="form-note">Local concept form—no data is transmitted or stored.</p>
    </form>
  );
}

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="source-link" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={15} aria-hidden="true" /></a>;
}
