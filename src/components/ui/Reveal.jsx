import { motion } from "framer-motion";

// Fades and lifts its children into view once, the first time they scroll on screen.
// Use it for blocks of content, not for every element: a few reveals read as intentional.
function Reveal({ children, delay = 0, y = 24, className = "", as = "div", ...props }) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Reveal;
