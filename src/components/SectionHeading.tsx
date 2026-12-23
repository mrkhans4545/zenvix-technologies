export default function SectionHeading({
  eyebrow,
  title,
  desc,
  light = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  light?: boolean;
}) {
  return (
    <div className={light ? "section-heading light" : "section-heading"}>
      <span className="eyebrow">
        <i /> {eyebrow}
      </span>
      <h2>
        {title.split("<br/>").map((part, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {part}
          </span>
        ))}
      </h2>
      {desc && <p>{desc}</p>}
    </div>
  );
}
