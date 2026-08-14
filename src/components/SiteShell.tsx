import { ChevronDown, Facebook, Instagram, Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { business, programs } from "../content";
import { sitePath } from "../sitePaths";
import type { RouteKey } from "../types";
import { MotionEnhancements } from "./MotionEnhancements";
import { ResponsiveImage } from "./ResponsiveImage";

const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Training", href: "/training/", hasMenu: true },
  { label: "Aircraft", href: "/our-aircraft/" },
  { label: "Instructors", href: "/about/" },
  { label: "Events", href: "/speakers/" },
  { label: "Contact", href: "/contact/" },
];

function isPathActive(href: string, route: RouteKey) {
  if (href === "/") return route === "home";
  if (href === "/training/") return ["training", "discovery", "private", "instrument", "commercial", "instructor", "tailwheel", "advanced", "mosaic"].includes(route);
  if (href === "/our-aircraft/") return route === "aircraft";
  if (href === "/about/") return route === "about";
  if (href === "/speakers/") return ["events", "pilotForADay"].includes(route);
  return route === "contact";
}

function Header({ route }: { route: RouteKey }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const menuId = useId();
  const trainingId = useId();
  const firstMobileLink = useRef<HTMLAnchorElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileMenu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstMobileLink.current?.focus();
    const focusable = Array.from(mobileMenu.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    const closeOrTrapFocus = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", closeOrTrapFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOrTrapFocus);
      menuButton.current?.focus();
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <span>{business.airport}</span>
          <a href={business.phoneHref}><Phone size={15} aria-hidden="true" /> Call or text {business.phoneDisplay}</a>
        </div>
      </div>
      <div className="nav-shell">
        <div className="container nav-shell__inner">
          <a className="brand" href={sitePath()} aria-label="Celestial Kinetics home">
            <ResponsiveImage stem="logo" alt="" widths={[240, 420]} width={140} height={108} sizes="140px" eager />
            <span><strong>Celestial Kinetics</strong><small>Flight Academy</small></span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {mainNavigation.map((item) => item.hasMenu ? (
              <div className="nav-dropdown" key={item.label} onMouseLeave={() => setTrainingOpen(false)}>
                <div className="nav-dropdown__trigger">
                  <a className={isPathActive(item.href, route) ? "active" : ""} href={sitePath(item.href)} aria-current={isPathActive(item.href, route) ? "page" : undefined}>{item.label}</a>
                  <button
                    type="button"
                    aria-expanded={trainingOpen}
                    aria-controls={trainingId}
                    aria-label="Show training programs"
                    onClick={() => setTrainingOpen((open) => !open)}
                  ><ChevronDown size={15} aria-hidden="true" /></button>
                </div>
                <div id={trainingId} className="training-menu" hidden={!trainingOpen}>
                  <p>Choose your next milestone</p>
                  {Object.values(programs).map((program) => (
                    <a key={program.key} href={sitePath(program.path)}>{program.shortName}<span>→</span></a>
                  ))}
                  <a href={sitePath("/mosaic/")}>Sport Pilot & MOSAIC<span>→</span></a>
                </div>
              </div>
            ) : (
              <a key={item.label} className={isPathActive(item.href, route) ? "active" : ""} href={sitePath(item.href)} aria-current={isPathActive(item.href, route) ? "page" : undefined}>{item.label}</a>
            ))}
          </nav>
          <a className="button button--gold nav-cta" href={sitePath("/start-training/")}>Start Training</a>
          <button ref={menuButton} className="menu-button" type="button" aria-expanded={menuOpen} aria-controls={menuId} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div ref={mobileMenu} id={menuId} className={`mobile-menu${menuOpen ? " open" : ""}`} role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {mainNavigation.map((item, index) => (
            <a ref={index === 0 ? firstMobileLink : undefined} key={item.label} href={sitePath(item.href)} aria-current={isPathActive(item.href, route) ? "page" : undefined} tabIndex={menuOpen ? 0 : -1}>{item.label}<span>→</span></a>
          ))}
          <div className="mobile-menu__programs">
            <p>Training programs</p>
            {Object.values(programs).map((program) => <a key={program.key} href={sitePath(program.path)} tabIndex={menuOpen ? 0 : -1}>{program.shortName}</a>)}
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand brand--footer" href={sitePath()} aria-label="Celestial Kinetics home">
            <ResponsiveImage stem="logo" alt="" widths={[240, 420]} width={130} height={100} sizes="130px" />
            <span><strong>Celestial Kinetics</strong><small>Flight Academy</small></span>
          </a>
          <p>Personalized Part 61 pilot training at Waupaca Municipal Airport in Central Wisconsin.</p>
          <div className="social-links">
            <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Celestial Kinetics on Facebook"><Facebook aria-hidden="true" /></a>
            <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Celestial Kinetics on Instagram"><Instagram aria-hidden="true" /></a>
          </div>
        </div>
        <div>
          <p className="footer-heading">Start here</p>
          <a href={sitePath("/start-training/")}>Start training</a>
          <a href={sitePath(programs.discovery.path)}>Discovery flight</a>
          <a href={sitePath("/training/")}>Training programs</a>
          <a href={sitePath("/our-aircraft/")}>Our aircraft</a>
        </div>
        <div>
          <p className="footer-heading">Visit the academy</p>
          <address>{business.schoolAddress.map((line) => <span key={line}>{line}</span>)}</address>
          <a href={business.phoneHref}><Phone size={16} aria-hidden="true" /> {business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}><Mail size={16} aria-hidden="true" /> {business.email}</a>
        </div>
        <div className="footer-action">
          <p className="footer-heading">Ready for the next step?</p>
          <p>Tell us what you want flying to make possible.</p>
          <a className="button button--gold" href={sitePath("/start-training/")}>Start Training Today</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Celestial Kinetics Flight Academy, LLC</span>
        <span>Concept site · <a href="https://vaelro.co/?utm_source=client_site&utm_medium=footer_credit&utm_campaign=celestial-kinetics" target="_blank" rel="noreferrer">Built by Vaelro</a></span>
      </div>
    </footer>
  );
}

export function SiteShell({ route, children }: { route: RouteKey; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header route={route} />
      <main id="main-content">{children}</main>
      <Footer />
      <div className="mobile-action-bar" aria-label="Quick actions">
        <a href={business.phoneHref}><Phone size={19} aria-hidden="true" /> Call / Text</a>
        <a href={sitePath("/start-training/")}>Start Training <span aria-hidden="true">→</span></a>
      </div>
      <MotionEnhancements />
    </>
  );
}
