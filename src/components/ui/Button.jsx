import { motion } from "framer-motion";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 select-none";

const variants = {
  primary: "bg-marigold px-6 py-3 text-night hover:bg-[#ffc461]",
  secondary:
    "border border-ridge bg-white/[0.02] px-6 py-3 text-snow hover:border-[#3a4c80] hover:bg-white/[0.06]",
  quiet: "px-1 py-2 text-haze hover:text-snow",
};

const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97, y: 0 },
  transition: { type: "spring", stiffness: 500, damping: 30 },
};

function classes(variant, className) {
  return `${base} ${variants[variant]} ${className}`;
}

// A link styled as a button. External links open in a new tab safely.
export function ButtonLink({ variant = "primary", external = false, className = "", children, ...props }) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const motionProps = variant === "quiet" ? {} : press;

  return (
    <motion.a {...motionProps} {...externalProps} className={classes(variant, className)} {...props}>
      {children}
    </motion.a>
  );
}

export function Button({ variant = "primary", className = "", children, type = "button", ...props }) {
  const motionProps = variant === "quiet" ? {} : press;

  return (
    <motion.button type={type} {...motionProps} className={classes(variant, className)} {...props}>
      {children}
    </motion.button>
  );
}
