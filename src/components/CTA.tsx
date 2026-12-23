import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-orb orb-one" />
          <div className="cta-orb orb-two" />
          <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            Have a challenge?
            <br />
            <em>We love those.</em>
          </h2>
          <p>
            Tell us what you’re building. We’ll bring the right minds to the
            table.
          </p>
          <Link className="button button-white" to="/contact">
            Start a conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
