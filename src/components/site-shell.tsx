import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { contactDetails } from "@/lib/website-content";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

function NavigationLinks({ className }: { className: string }) {
  return (
    <>
      {navigation.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={className}
          onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <div className="topline">
        <div className="site-container topline-inner">
          <p>Practical help for everyday tasks.</p>
          <span><MapPin aria-hidden="true" size={14} /> {contactDetails.location}</span>
        </div>
      </div>

      <header className="site-header">
        <div className="site-container header-inner">
          <Link className="brand-lockup" to="/" aria-label="FRIMAT TECHNOLOGIES home">
            <span className="brand-name">FRIMAT <strong>TECHNOLOGIES</strong></span>
            <span className="brand-tagline">{contactDetails.tagline}</span>
          </Link>

          <nav className="desktop-navigation" aria-label="Main navigation">
            <NavigationLinks className="site-nav-link" />
          </nav>

          <div className="header-cta-wrap">
            <a className="header-phone" href={contactDetails.phoneLink}>
              <Phone aria-hidden="true" size={15} /> {contactDetails.phone}
            </a>
            <a className="button button-primary header-cta" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
              Chat on WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>

          <details className="mobile-navigation">
            <summary><span>Menu</span></summary>
            <nav className="mobile-navigation-panel" aria-label="Mobile navigation">
              <NavigationLinks className="mobile-nav-link" />
              <a className="mobile-whatsapp" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" size={17} /> Chat on WhatsApp
              </a>
              <div className="mobile-contact-links" aria-label="Direct contact">
                <a className="mobile-contact-link" href={contactDetails.phoneLink}>
                  <Phone aria-hidden="true" size={16} /> <span>{contactDetails.phone}</span>
                </a>
                <a className="mobile-contact-link" href={`mailto:${contactDetails.email}`}>
                  <Mail aria-hidden="true" size={16} /> <span>{contactDetails.email}</span>
                </a>
              </div>
            </nav>
          </details>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <div className="footer-brand-column">
            <Link className="brand-lockup footer-brand" to="/">
              <span className="brand-name">FRIMAT <strong>TECHNOLOGIES</strong></span>
              <span className="brand-tagline">{contactDetails.tagline}</span>
            </Link>
            <p>Your one-stop cyber café for printing, digital services and creative work in Nairobi.</p>
          </div>

          <div className="footer-link-column">
            <p className="footer-heading">Explore</p>
            <Link to="/services">Our services</Link>
            <Link to="/about">About FRIMAT</Link>
            <Link to="/contact">Contact us</Link>
          </div>

          <div className="footer-contact-column">
            <p className="footer-heading">Let’s connect</p>
            <a href={contactDetails.phoneLink}><Phone aria-hidden="true" size={15} /> {contactDetails.phone}</a>
            <a href={`mailto:${contactDetails.email}`}><Mail aria-hidden="true" size={15} /> {contactDetails.email}</a>
            <span><MapPin aria-hidden="true" size={15} /> {contactDetails.location}</span>
            <span><Clock3 aria-hidden="true" size={15} /> {contactDetails.openingHours}</span>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>© {new Date().getFullYear()} FRIMAT TECHNOLOGIES</span>
          <span>{contactDetails.tagline}</span>
        </div>
      </footer>
    </div>
  );
}