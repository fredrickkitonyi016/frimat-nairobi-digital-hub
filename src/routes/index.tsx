import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import heroAsset from "@/assets/frimat-cafe-hero.asset.json";
import { contactDetails, serviceGroups } from "@/lib/website-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FRIMAT TECHNOLOGIES | Digital Services in Nairobi" },
      {
        name: "description",
        content:
          "Printing, e-Citizen guidance, digital support and creative design in Nairobi. Fast, affordable, friendly help — all under one roof.",
      },
      { property: "og:title", content: "FRIMAT TECHNOLOGIES | Nairobi" },
      {
        property: "og:description",
        content: "Your one-stop cyber café for printing, digital services and creative work in Nairobi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section site-container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" /> YOUR EVERYDAY DIGITAL PARTNER · NAIROBI</p>
          <h1>
            Get the important things <em>done.</em>
          </h1>
          <p className="hero-description">
            Printing, e-Citizen guidance, digital support and thoughtful design — all under one roof.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
              Chat with our team <ArrowRight aria-hidden="true" size={18} />
            </a>
            <Link className="text-link" to="/services">
              Explore services <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-icon"><Sparkles aria-hidden="true" size={17} /></span>
            <span>Friendly help for everyday tasks, from start to finish.</span>
          </div>
        </div>

        <figure className="hero-visual">
          <img
            src={heroAsset.url}
            alt="A welcoming cyber café work counter with a printer, laptop and stationery"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          <figcaption className="photo-caption">
            <span className="caption-dot" />
            One friendly stop for getting things done
          </figcaption>
          <div className="photo-sticker" aria-hidden="true">
            <span>Here to</span>
            <strong>help.</strong>
          </div>
        </figure>
      </section>

      <section className="promise-strip" aria-label="What you can expect">
        <div className="site-container promise-grid">
          {["Fast turnaround", "Affordable service", "Friendly guidance", "Many services, one stop"].map((promise) => (
            <p key={promise}><Check aria-hidden="true" size={17} /> {promise}</p>
          ))}
        </div>
      </section>

      <section className="section-block site-container">
        <div className="section-heading-row">
          <div className="section-heading">
            <p className="eyebrow">WHAT WE CAN HELP WITH</p>
            <h2>Everyday tasks, made simpler.</h2>
            <p>Bring us the small details and the big paperwork. We’ll help you move forward.</p>
          </div>
          <Link className="text-link heading-link" to="/services">
            View all services <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="service-preview-grid">
          {serviceGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article className="service-preview-card" key={group.title}>
                <span className="service-icon"><Icon aria-hidden="true" size={22} strokeWidth={1.8} /></span>
                <p className="card-kicker">{group.kicker}</p>
                <h3>{group.title}</h3>
                <p className="service-card-description">{group.description}</p>
                <Link className="card-link" to="/services" aria-label={`See ${group.title} services`}>
                  Learn more <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="government-band">
        <div className="site-container government-content">
          <div className="government-copy">
            <p className="eyebrow eyebrow-on-dark">A LITTLE HELP GOES A LONG WAY</p>
            <h2>Government applications feel easier with someone by your side.</h2>
            <p>
              Get friendly, expert-guided help with e-Citizen, KRA, NTSA and HELB services. We’ll help you understand the steps and prepare what you need.
            </p>
            <a className="button button-light" href={`${contactDetails.whatsapp}?text=Hello%20FRIMAT%20TECHNOLOGIES%2C%20I%20need%20help%20with%20a%20government%20service.`} target="_blank" rel="noreferrer">
              Ask us a question <ArrowRight aria-hidden="true" size={17} />
            </a>
          </div>
          <div className="government-checklist">
            {["Passport applications", "KRA PIN & tax returns", "NTSA services", "HELB loan applications"].map((item) => (
              <div className="government-check" key={item}>
                <span><Check aria-hidden="true" size={16} /></span>{item}
              </div>
            ))}
            <p className="government-note">Clear guidance, one step at a time.</p>
          </div>
        </div>
      </section>

      <section className="story-teaser site-container">
        <div className="story-emblem" aria-hidden="true"><Sparkles size={27} /></div>
        <div className="story-teaser-copy">
          <p className="eyebrow">A PLACE TO GET THINGS DONE</p>
          <h2>Good service should feel straightforward.</h2>
          <p>We bring useful digital services together with patient, practical support — so you can focus on what matters next.</p>
        </div>
        <Link className="button button-outline" to="/about">
          Get to know us <ArrowRight aria-hidden="true" size={17} />
        </Link>
      </section>

      <section className="closing-cta">
        <div className="site-container closing-cta-inner">
          <div>
            <p className="eyebrow">NEED A HAND?</p>
            <h2>Tell us what you’re working on.</h2>
            <p>Call, email or WhatsApp — we’ll help you find the right service.</p>
          </div>
          <a className="button button-primary" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp FRIMAT <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
