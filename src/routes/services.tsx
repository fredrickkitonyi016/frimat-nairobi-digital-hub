import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { contactDetails, serviceGroups } from "@/lib/website-content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | FRIMAT TECHNOLOGIES Nairobi" },
      {
        name: "description",
        content: "Explore printing, e-Citizen guidance, internet, digital support, creative design and retail services from FRIMAT TECHNOLOGIES in Nairobi.",
      },
      { property: "og:title", content: "Services | FRIMAT TECHNOLOGIES" },
      { property: "og:description", content: "Printing, government application guidance, digital support and creative services in Nairobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="inner-page">
      <section className="page-intro site-container">
        <p className="eyebrow"><span className="eyebrow-mark" /> OUR SERVICES</p>
        <h1>The help you need, <em>all in one place.</em></h1>
        <p>From the document in your hand to the application on your screen, we’re here with practical support.</p>
      </section>

      <section className="service-detail-list site-container" aria-label="FRIMAT TECHNOLOGIES services">
        {serviceGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <article className="service-detail-card" key={group.title}>
              <div className="service-detail-heading">
                <span className="service-icon"><Icon aria-hidden="true" size={23} strokeWidth={1.8} /></span>
                <div>
                  <p className="card-kicker">{group.kicker}</p>
                  <h2>{group.title}</h2>
                </div>
                <span className="service-count">0{index + 1}</span>
              </div>
              <p className="service-detail-description">{group.description}</p>
              <ul className="service-list">
                {group.items.map((item) => (
                  <li key={item}><Check aria-hidden="true" size={16} /><span>{item}</span></li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      <section className="service-bottom-cta site-container">
        <div>
          <p className="eyebrow">NOT SURE WHERE TO START?</p>
          <h2>Tell us what you need. We’ll point you in the right direction.</h2>
        </div>
        <a className="button button-primary" href={contactDetails.whatsapp} target="_blank" rel="noreferrer">
          Ask us on WhatsApp <ArrowRight aria-hidden="true" size={17} />
        </a>
      </section>
      <div className="page-footer-link site-container"><Link className="text-link" to="/contact">More ways to reach us <ArrowRight aria-hidden="true" size={16} /></Link></div>
    </div>
  );
}