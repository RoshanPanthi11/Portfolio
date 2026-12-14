// Technology chips. `max` shows the first few and counts the rest.
function TechList({ items, max, className = "" }) {
  const shown = max ? items.slice(0, max) : items;
  const rest = items.length - shown.length;

  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Technologies used">
      {shown.map((tech) => (
        <li
          key={tech}
          className="rounded-md border border-ridge bg-white/[0.015] px-2 py-0.5 text-[13px] leading-6 text-haze"
        >
          {tech}
        </li>
      ))}
      {rest > 0 && <li className="px-1 text-[13px] leading-7 text-dim">+{rest} more</li>}
    </ul>
  );
}

export default TechList;
