import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { process } from "../data/site";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";
export default function Process() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <i /> OUR APPROACH
          </span>
          <h1>
            Thoughtful by design.
            <br />
            <span className="gradient-text">Clear by nature.</span>
          </h1>
          <p>
            Good work comes from good collaboration. Here’s how we turn a
            promising brief into progress you can see.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="THE ZENVIX METHOD"
            title="Five steps. One shared direction."
          />
          <div className="timeline">
            {process.map(([n, t, d]) => (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="timeline-item"
                key={n}
              >
                <span className="timeline-number">{n}</span>
                <div className="timeline-line" />
                <div className="timeline-copy">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
                <span className="timeline-mark">✳</span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad process-note">
        <div className="container">
          <div>
            <span className="eyebrow">
              <i /> BUILT TO BE COLLABORATIVE
            </span>
            <h2>
              Clear communication.
              <br />
              <em>Better outcomes.</em>
            </h2>
          </div>
          <p>
            We keep you close to the work with shared priorities, regular
            checkpoints and decisions explained in plain language. No mystery
            process. Just focused momentum.
          </p>
          <Link className="under-link" to="/contact">
            Start a conversation <ArrowUpRight />
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
