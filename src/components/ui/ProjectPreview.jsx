import { Lock } from "lucide-react";

// Light syntax colouring for the code previews: HTTP methods, status lines,
// strings, arrows and comments. Enough to read at a glance, nothing more.
const METHOD = /^(GET|POST|PUT|PATCH|DELETE)\b/;
const STATUS = /^([1-5]\d\d)\s+[A-Za-z]+/;
const TOKENS = /("(?:[^"\\]|\\.)*"|→|#.*$)/g;

function CodeLine({ line }) {
  if (!line.trim()) return <span>{" "}</span>;
  if (/^\s*(\/\/|#)/.test(line)) return <span className="text-dim">{line}</span>;

  let head = null;
  let rest = line;
  const method = line.match(METHOD);
  const status = line.match(STATUS);
  if (method) {
    head = <span className="text-marigold">{method[0]}</span>;
    rest = line.slice(method[0].length);
  } else if (status) {
    const ok = status[1].startsWith("2");
    head = <span className={ok ? "text-leaf" : "text-[#ff9b8f]"}>{status[0]}</span>;
    rest = line.slice(status[0].length);
  }

  const parts = rest.split(TOKENS).filter(Boolean);
  return (
    <span>
      {head}
      {parts.map((part, i) => {
        if (part.startsWith('"')) return <span key={i} className="text-glacier">{part}</span>;
        if (part === "→" || part.startsWith("#")) return <span key={i} className="text-dim">{part}</span>;
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

function Frame({ label, icon, children, className = "" }) {
  return (
    <figure
      className={`relative m-0 overflow-hidden rounded-2xl border border-ridge bg-raised transition-colors duration-300 group-hover:border-[#33467a] ${className}`}
    >
      <figcaption className="flex h-9 items-center gap-3 border-b border-ridge px-4 text-xs text-dim">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2 rounded-full bg-[#2b3a64]" />
          <span className="size-2 rounded-full bg-[#2b3a64]" />
          <span className="size-2 rounded-full bg-[#2b3a64]" />
        </span>
        <span className="flex min-w-0 items-center gap-1.5">
          {icon}
          <span className="truncate">{label}</span>
        </span>
      </figcaption>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </figure>
  );
}

function ProjectPreview({ project, sizes = "(min-width: 1024px) 640px, 100vw", eager = false, className = "" }) {
  const { preview } = project;

  if (preview.kind === "image") {
    return (
      <Frame label={preview.host} icon={<Lock aria-hidden className="size-3" />} className={className}>
        <img
          src={preview.src}
          srcSet={`${preview.srcSmall} 640w, ${preview.src} 1280w`}
          sizes={sizes}
          width="1280"
          height="800"
          alt={preview.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
      </Frame>
    );
  }

  return (
    <Frame label={preview.label} className={className}>
      <div className="bg-dots absolute inset-0" aria-hidden />
      <pre
        className="relative h-full overflow-hidden p-5 font-mono text-[12px] leading-[1.7] text-snow/90 transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:p-6 sm:text-[13px]"
      >
        <code>
          {preview.lines.map((line, i) => (
            <span key={i} className="block whitespace-pre">
              <CodeLine line={line} />
            </span>
          ))}
        </code>
      </pre>
      {/* lines run past the edge like in an editor; fade them out instead of wrapping */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-raised to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-raised to-transparent" />
    </Frame>
  );
}

export default ProjectPreview;
