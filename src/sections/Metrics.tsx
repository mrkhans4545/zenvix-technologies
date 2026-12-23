import AnimatedStat from "../components/AnimatedStat";
import { services, projects, process } from "../data/site";
const metrics = [
  { value: services.length, label: "Specialist services" },
  { value: projects.length, label: "Featured solutions" },
  { value: process.length, label: "Delivery stages" },
];
export default function Metrics() {
  return (
    <section className="metrics" aria-label="Our capabilities">
      <div className="container metrics-grid">
        {metrics.map((item) => (
          <AnimatedStat key={item.label} {...item} />
        ))}
      </div>
    </section>
  );
}
