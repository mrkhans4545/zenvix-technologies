import photo from "../assets/technology-studio.webp";
import Metrics from "../sections/Metrics";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  MoveUpRight,
  Globe2,
  BrainCircuit,
  LineChart,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import CTA from "../components/CTA";
import { services, projects, process } from "../data/site";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="hero-copy"
          >
            <span className="eyebrow">
              <i /> INNOVATING TECHNOLOGY. EMPOWERING BUSINESSES.
            </span>
            <h1>
              Technology that
              <br />
              moves <span className="gradient-text">business</span>
              <br />
              forward<span className="blue-dot">.</span>
            </h1>
            <p>
              We blend thoughtful engineering, practical AI and digital growth
              to help ambitious businesses move from idea to impact.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/contact">
                Let’s build together <ArrowUpRight size={18} />
              </Link>
              <Link className="text-link" to="/services">
                Explore our services <MoveUpRight size={17} />
              </Link>
            </div>
            <div className="hero-foot">
              <span>Strategy-led thinking</span>
              <span>Built to scale</span>
              <span>Human by design</span>
            </div>
          </motion.div>
          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="hero-photo-frame">
              <img
                className="hero-photo"
                src={photo}
                alt="Modern software development studio with enterprise dashboard on a monitor"
                fetchPriority="high"
                width={1400}
                height={789}
              />
            </div>
            <div className="float-card card-ai">
              <BrainCircuit />
              <span>AI, made useful</span>
              <small>Intelligence × impact</small>
            </div>
            <div className="float-card card-web">
              <Globe2 />
              <span>Digital experiences</span>
              <small>Designed to connect</small>
            </div>
            <div className="float-card card-growth">
              <LineChart />
              <span>Growth mindset</span>
              <small>Always evolving</small>
            </div>
          </motion.div>
        </div>
        <a href="#intro" className="scroll-cue">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>
      <section id="intro" className="intro section-pad">
        <div className="container intro-grid">
          <div className="intro-aside">
            <span className="eyebrow">
              <i /> THE ZENVIX POINT OF VIEW
            </span>
          </div>
          <div>
            <h2>
              Good technology
              <br />
              should feel <span className="serif-italic">effortless.</span>
            </h2>
            <p className="lead">
              The best digital solutions don’t just look impressive. They solve
              real problems, create better experiences and unlock new
              possibilities.
            </p>
            <p className="muted">
              Zenvix Technologies brings product thinking, engineering craft and
              growth strategy together — so every piece of the digital puzzle
              works harder for your business.
            </p>
            <Link to="/about" className="under-link">
              Get to know us <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <Metrics />
      <section className="services-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="The right expertise.<br/>One connected team."
            desc="From your first digital touchpoint to the systems behind it, we help make every interaction count."
          />
          <div className="service-grid">
            {services.slice(0, 6).map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                >
                  <Link to="/services" className="service-card">
                    <div className="service-card-top">
                      <span className="service-icon">
                        <Icon size={21} />
                      </span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                    <span className="card-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
          <div className="center-action">
            <Link className="button button-outline" to="/services">
              Explore all services <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="work-section section-pad">
        <div className="container">
          <div className="split-heading">
            <SectionHeading
              eyebrow="SELECTED WORK"
              title="Digital solutions<br/>built for business."
              desc="A look at the business platforms and AI solutions we have worked on."
            />
            <Link to="/projects" className="under-link desktop-link">
              Explore our work <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => (
              <motion.div
                key={p.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                <Link
                  to="/projects"
                  className={`project-card project-${p.tone}`}
                >
                  <div className="project-visual">
                    <img
                      className="project-image"
                      src={p.image}
                      alt={`${p.title} illustrative interface mockup`}
                      loading="lazy"
                    />
                    <span className="project-number">INTERFACE MOCKUP</span>
                    <span className="project-open">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="project-meta">
                    <div>
                      <span className="eyebrow">{p.type}</span>
                      <h3>{p.title}</h3>
                      <p>{p.desc}</p>
                    </div>
                    <span className="project-arrow">
                      <ArrowUpRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <p className="disclaimer">
            Want to see how these solutions work? Get in touch to request a
            demo.
          </p>
        </div>
      </section>
      <section className="process-preview section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="A clear path from<br/>possibility to progress."
          />
          <div className="process-row">
            {process.map(([n, t, d]) => (
              <div className="process-mini" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <Link to="/process" className="under-link">
            Explore our process <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
