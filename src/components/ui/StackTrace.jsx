import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import traces from "../../../data/traces";

const STEP_MS = 950; // time for the request to travel to the next layer
const HOLD_MS = 3200; // pause on the finished trace before the next project
const ease = [0.22, 1, 0.36, 1];

function TraceStep({ step, index, reached, isLast }) {
  const Icon = step.icon;
  const travelled = reached > index; // the line below this node has been crossed

  return (
    <li className="relative grid grid-cols-[2rem_1fr] gap-x-4 pb-5 last:pb-0">
      {!isLast && (
        <span aria-hidden className="absolute bottom-[-4px] left-[15px] top-[36px] w-[2px] rounded bg-ridge">
          <motion.span
            className="absolute inset-0 origin-top rounded bg-marigold"
            initial={false}
            animate={{ scaleY: travelled ? 1 : 0 }}
            transition={{ duration: (STEP_MS / 1000) * 0.85, ease: "easeInOut" }}
          />
          {/* the request itself: a bright point riding the front of the line */}
          <motion.span
            className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold shadow-[0_0_12px_3px_rgba(245,176,65,0.55)]"
            initial={false}
            animate={travelled ? { top: ["0%", "100%"], opacity: [0, 1, 1, 0] } : { top: "0%", opacity: 0 }}
            transition={{ duration: (STEP_MS / 1000) * 0.85, ease: "easeInOut" }}
          />
        </span>
      )}

      <span
        className={`relative z-10 mt-0.5 grid size-8 place-items-center rounded-full border transition-colors duration-300 ${
          reached >= index ? "border-marigold bg-marigold/12 text-marigold" : "border-ridge bg-night text-dim"
        }`}
      >
        <Icon aria-hidden className="size-[15px]" />
        {reached === index && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full border border-marigold"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        )}
      </span>

      <div className={`min-w-0 transition-opacity duration-300 ${reached >= index ? "opacity-100" : "opacity-45"}`}>
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm leading-6">
          <span className="type-label text-snow">{step.layer}</span>
          <span className="text-dim">{step.tech}</span>
        </p>
        <p
          className={
            step.code
              ? "mt-0.5 break-words font-mono text-[12.5px] leading-5 text-glacier"
              : "mt-0.5 text-[14.5px] leading-6 text-haze"
          }
        >
          {step.detail}
        </p>
      </div>
    </li>
  );
}

// Hero visual: replays a real request path from each project, layer by layer.
// Auto-advances only while visible; pauses on hover or focus; static with reduced motion.
function StackTrace() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [reached, setReached] = useState(-1);
  const [paused, setPaused] = useState(false);

  const total = traces[active].steps.length;
  const shownReached = reduce ? total - 1 : reached;

  useEffect(() => {
    if (reduce || !inView) return;
    let timer;
    if (reached < total - 1) {
      timer = setTimeout(() => setReached((r) => r + 1), reached < 0 ? 700 : STEP_MS);
    } else if (!paused) {
      timer = setTimeout(() => {
        setActive((a) => (a + 1) % traces.length);
        setReached(-1);
      }, HOLD_MS);
    }
    return () => clearTimeout(timer);
  }, [reduce, inView, reached, total, paused]);

  const select = (index) => {
    setActive(index);
    setReached(-1);
  };

  const onKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (active + keys[event.key] + traces.length) % traces.length;
    select(next);
    document.getElementById(`trace-tab-${next}`)?.focus();
  };

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative rounded-[1.375rem] border border-ridge bg-raised/80 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-sm sm:p-6"
    >
      <p className="text-sm text-dim">Follow a request through one of my projects</p>
      {/* tighter on phones so all tabs fit from 360px up; narrower screens wrap rather than hide a tab */}
      <div
        role="tablist"
        aria-label="Request traces from my projects"
        onKeyDown={onKeyDown}
        className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-b border-ridge sm:gap-x-5"
      >
        {traces.map((trace, i) => (
          <button
            key={trace.project}
            id={`trace-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`trace-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            className={`relative shrink-0 whitespace-nowrap pb-2.5 text-[14px] font-medium transition-colors sm:text-[14.5px] ${
              active === i ? "text-snow" : "text-dim hover:text-haze"
            }`}
          >
            {trace.title}
            {active === i && (
              <motion.span
                layoutId="trace-tab"
                className="absolute inset-x-0 -bottom-px h-[2px] rounded bg-marigold"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* All traces share one grid cell, so the panel keeps the height of the tallest: no layout shift */}
      <div className="mt-5 grid">
        {traces.map((trace, i) => {
          const isActive = active === i;
          return (
            <motion.div
              key={trace.project}
              id={`trace-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`trace-tab-${i}`}
              inert={!isActive}
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.4, ease }}
              className="[grid-area:1/1]"
            >
              <p className="mb-5 text-[15px] text-haze">{trace.caption}</p>
              <ol>
                {trace.steps.map((step, s) => (
                  <TraceStep
                    key={step.layer}
                    step={step}
                    index={s}
                    reached={isActive ? shownReached : -1}
                    isLast={s === trace.steps.length - 1}
                  />
                ))}
              </ol>
              <a
                href={`#project-${trace.project}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-marigold underline-offset-4 hover:underline"
              >
                See the {trace.title} project
                <ArrowDown aria-hidden className="size-3.5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default StackTrace;
