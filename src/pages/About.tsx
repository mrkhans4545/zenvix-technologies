import photo from "../assets/team-collaboration.webp";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";
export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <i /> A LITTLE ABOUT US
          </span>
          <h1>
            Curious minds.
            <br />
            <span className="gradient-text">Meaningful</span> work.
          </h1>
          <p>
            We’re a technology and digital growth partner focused on making
            ambitious ideas work in the real world.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container story-grid">
          <figure className="story-visual">
            <img
              src={photo}
              alt="Illustrative technology team collaborating on a software product"
              width={1100}
              height={825}
              loading="lazy"
            />
            <figcaption>Illustrative imagery</figcaption>
          </figure>
          <div className="story-copy">
            <span className="eyebrow">
              <i /> OUR STORY
            </span>
            <h2>
              Built around the belief that <em>better is possible.</em>
            </h2>
            <p className="lead">
              Business moves quickly. Your digital foundation should help you
              keep up — and create room to go further.
            </p>
            <p className="muted">
              Zenvix Technologies exists to bring clarity to complexity. We
              connect strategy, design, software and intelligent automation to
              create digital experiences that are useful, resilient and ready
              for what comes next.
            </p>
            <p className="muted">
              We value clear communication, considered decisions and work that
              makes a measurable difference.
            </p>
            <Link to="/contact" className="under-link">
              Let’s talk about your idea <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="values-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="Principles behind<br/>the pixels."
            desc="A few simple beliefs shape how we think, collaborate and deliver."
          />
          <div className="values-grid">
            {[
              [
                Compass,
                "Clarity first",
                "Make the complex understandable. Start with the real problem, then choose the right solution.",
              ],
              [
                Lightbulb,
                "Curiosity always",
                "Stay open, keep learning and explore better ways to make technology useful.",
              ],
              [
                HeartHandshake,
                "People matter",
                "Build with empathy, communicate honestly and treat collaboration as a craft.",
              ],
              [
                ShieldCheck,
                "Quality with intent",
                "Sweat the details that matter: reliability, accessibility, performance and trust.",
              ],
            ].map(([Icon, title, desc]: any) => (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="value-card"
                key={title}
              >
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad mission-section">
        <div className="container mission-grid">
          <article>
            <h2>Our mission</h2>
            <p>
              Make technology accessible, purposeful and practical for
              businesses of every size, connecting useful software with a clear
              digital strategy.
            </p>
          </article>
          <article>
            <h2>Our vision</h2>
            <p>
              Help organizations build lasting digital foundations that evolve
              with their people, customers and opportunities.
            </p>
          </article>
        </div>
      </section>
      <CTA />
    </>
  );
}
