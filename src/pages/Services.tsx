import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/site";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";
const benefits = [
  "Faster browsing and clearer conversion paths",
  "Less manual work and better access to operational data",
  "Convenient access across mobile devices",
  "More useful workflows with intelligent assistance",
  "Faster answers to routine questions",
  "Fewer repetitive tasks and handoffs",
  "Software aligned with your business requirements",
  "Simpler shopping and checkout journeys",
  "Improved search discoverability",
  "More focused advertising and measurable campaigns",
  "Consistent brand communication",
  "Clearer interfaces and fewer usability barriers",
  "A recognizable and consistent visual identity",
];
export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <i /> OUR CAPABILITIES
          </span>
          <h1>
            Everything you need
            <br />
            to <span className="gradient-text">move forward.</span>
          </h1>
          <p>
            Specialist skills, connected thinking and solutions that meet your
            business where it is — and where it wants to go.
          </p>
        </div>
      </section>
      <section className="section-pad services-page">
        <div className="container">
          <SectionHeading
            eyebrow="13 WAYS TO CREATE IMPACT"
            title="Explore what we can do."
          />
          <div className="all-services">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="service-row"
                  key={s.title}
                >
                  <span className="service-row-icon">
                    <Icon />
                  </span>
                  <div className="service-row-main">
                    <span className="eyebrow">{s.category}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <p>
                      <strong>Benefit:</strong> {benefits[i]}
                    </p>
                    <div className="tags">
                      {s.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(s.title)}`}
                    aria-label={`Enquire about ${s.title}`}
                    className="service-row-link"
                  >
                    Discuss service <ArrowUpRight size={16} />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
