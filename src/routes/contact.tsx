import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { contactDetails } from "@/lib/website-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | FRIMAT TECHNOLOGIES Nairobi" },
      {
        name: "description",
        content: "Call, WhatsApp or email FRIMAT TECHNOLOGIES for printing, e-Citizen guidance, digital services and creative design in Nairobi.",
      },
      { property: "og:title", content: "Contact FRIMAT TECHNOLOGIES" },
      { property: "og:description", content: "Reach our Nairobi cyber café by phone, WhatsApp or email." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="inner-page contact-page">
      <section className="page-intro site-container">
        <p className="eyebrow"><span className="eyebrow-mark" /> CONTACT FRIMAT</p>
        <h1>Let’s talk about <em>what you need.</em></h1>
        <p>Reach out and our friendly team will help you find the right service or next step.</p>
      </section>

      <section className="site-container contact-method-grid" aria-label="Contact options">
        <a className="contact-method-card contact-method-featured" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
          <span className="contact-method-icon"><MessageCircle aria-hidden="true" size={22} /></span>
          <span className="card-kicker">QUICK QUESTION?</span>
          <strong>Chat with us on WhatsApp</strong>
          <span>Tell us what you’re working on and we’ll point you in the right direction.</span>
          <span className="contact-card-action">Start a chat <ArrowRight aria-hidden="true" size={16} /></span>
        </a>

        <a className="contact-method-card" href={contactDetails.phoneLink}>
          <span className="contact-method-icon"><Phone aria-hidden="true" size={21} /></span>
          <span className="card-kicker">CALL US</span>
          <strong>{contactDetails.phone}</strong>
          <span>Speak with our team about a service or visit.</span>
          <span className="contact-card-action">Call FRIMAT <ArrowRight aria-hidden="true" size={16} /></span>
        </a>

        <a className="contact-method-card" href={`mailto:${contactDetails.email}`}>
          <span className="contact-method-icon"><Mail aria-hidden="true" size={21} /></span>
          <span className="card-kicker">EMAIL</span>
          <strong className="email-address">{contactDetails.email}</strong>
          <span>Send details about the document or design you need.</span>
          <span className="contact-card-action">Send an email <ArrowRight aria-hidden="true" size={16} /></span>
        </a>

        <article className="contact-method-card contact-location-card">
          <span className="contact-method-icon"><MapPin aria-hidden="true" size={21} /></span>
          <span className="card-kicker">FIND US</span>
          <strong>{contactDetails.location}</strong>
          <span>Find us in Pipeline. Message us for the exact shop location and directions.</span>
          <div className="contact-card-hours">
            <Clock3 aria-hidden="true" size={16} />
            <span>{contactDetails.openingHours}</span>
          </div>
          <a className="contact-card-action" href={`${contactDetails.whatsapp}?text=Hello%20FRIMAT%20TECHNOLOGIES%2C%20please%20share%20your%20shop%20location.`} target="_blank" rel="noreferrer">
            Ask for directions <ArrowRight aria-hidden="true" size={16} />
          </a>
        </article>
      </section>

      <section className="contact-help site-container">
        <div>
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2>Printing, applications or a creative idea?</h2>
          <p className="contact-visit-note">{contactDetails.walkInsNote} {contactDetails.paymentNote}</p>
          <p>For e-Citizen, KRA, NTSA or HELB guidance, bring your national ID and relevant application or reference details. Keep passwords, PINs and one-time codes private.</p>
        </div>
        <Link className="button button-outline" to="/services">Browse our services <ArrowRight aria-hidden="true" size={17} /></Link>
      </section>
    </div>
  );
}