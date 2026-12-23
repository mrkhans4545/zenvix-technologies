import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/site";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";

export default function Projects() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <i /> OUR WORK / DIGITAL SOLUTIONS
          </span>
          <h1>
            Real problems.
            <br />
            <span className="gradient-text">Thoughtful solutions.</span>
          </h1>
          <p>
            We build practical digital products that help businesses organize
            operations, serve people better and work smarter.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title="A few things we’ve built."
            desc="Explore our work across business management, education technology and AI-powered conversations."
          />
          <div className="project-list">
            {projects.map((p, i) => (
              <motion.article
                className={`project-card project-${p.tone}`}
                key={p.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="project-visual large">
                  <img
                    className="project-image"
                    src={p.image}
                    alt={`${p.title} illustrative interface mockup`}
                    loading="lazy"
                  />
                  <span className="project-number">INTERFACE MOCKUP</span>
                </div>
                <div className="project-meta">
                  <div>
                    <span className="eyebrow">{p.type}</span>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="tags">
                      {p.chips.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  </div>
                  <Link
                    className="button"
                    to={`/contact?demo=${encodeURIComponent(p.title)}`}
                  >
                    Request a demo <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="demo-callout">
            <div>
              <span className="eyebrow">
                <i /> WANT A CLOSER LOOK?
              </span>
              <h2>Interested in a live demo?</h2>
              <p>
                Tell us which solution you’d like to explore. Contact our team
                to discuss the project and request a suitable demo.
              </p>
            </div>
            <Link className="button" to="/contact">
              Request a demo <MessageCircle size={17} />
            </Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
