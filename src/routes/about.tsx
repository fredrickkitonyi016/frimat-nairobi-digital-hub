import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { contactDetails } from "@/lib/website-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | FRIMAT TECHNOLOGIES Nairobi" },
      {
        name: "description",
        content: "Meet FRIMAT TECHNOLOGIES, a Nairobi cyber café and digital services hub helping make everyday tasks simpler.",
      },
      { property: "og:title", content: "About FRIMAT TECHNOLOGIES" },
      { property: "og:description", content: "A friendly cyber café and digital services hub in Nairobi, Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="inner-page">
      <section className="page-intro site-container">
        <p className="eyebrow"><span className="eyebrow-mark" /> ABOUT FRIMAT</p>
        <h1>Everyday digital help, <em>with a human touch.</em></h1>
        <p>We make everyday tasks simpler for people across Nairobi — with useful services, friendly guidance and work done with care.</p>
      </section>

      <section className="about-story site-container">
        <div className="about-story-copy">
          <p className="eyebrow">WHO WE ARE</p>
          <h2>A practical place to get things moving.</h2>
          <p>
            FRIMAT TECHNOLOGIES is a modern cyber café and digital services hub built for students, job seekers, entrepreneurs and professionals. We bring printing, government application guidance, internet access and creative design together in one convenient place.
          </p>
          <p>
            Whether you’re preparing an important document or navigating an online application, our team is here to make the next step feel clearer.
          </p>
          <Link className="text-link" to="/services">See how we can help <ArrowRight aria-hidden="true" size={16} /></Link>
        </div>
        <div className="about-quote-card">
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>Connecting Innovation.<br />Delivering Solutions.</p>
          <span className="quote-caption">The FRIMAT TECHNOLOGIES promise</span>
        </div>
      </section>

      <section className="values-section">
        <div className="site-container">
          <div className="section-heading about-values-heading">
            <p className="eyebrow">THE WAY WE WORK</p>
            <h2>Good help is simple, clear and kind.</h2>
          </div>
          <div className="values-grid">
            {[
              { title: "One convenient stop", text: "Printing, digital services, government applications and creative work together under one roof." },
              { title: "Friendly guidance", text: "Our team is ready to walk you through common online tasks and applications." },
              { title: "Care in every detail", text: "We aim for reliable work, helpful service and a smooth experience from start to finish." },
            ].map((value) => (
              <article className="value-card" key={value.title}>
                <span className="value-check"><Check aria-hidden="true" size={17} /></span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="leader-panel site-container">
        <div className="leader-initials" aria-hidden="true">FK</div>
        <div>
          <p className="eyebrow">MEET THE CEO</p>
          <h2>{contactDetails.ceo}</h2>
          <p>Leading FRIMAT TECHNOLOGIES with a focus on connection, practical service and useful solutions.</p>
        </div>
      </section>

      <section className="about-cta site-container">
        <div>
          <p className="eyebrow">HERE WHEN YOU NEED US</p>
          <h2>Let’s get your next task sorted.</h2>
        </div>
        <Link className="button button-primary" to="/contact">Get in touch <ArrowRight aria-hidden="true" size={17} /></Link>
      </section>
    </div>
  );
}