import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import contours from "../../assets/contours.svg";

// Faint topographic lines (the hills around the Kathmandu valley) behind the hero.
// They drift very slowly and move at a slower rate than the page when scrolling.
function Contours() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 140]);

  return (
    <motion.div
      aria-hidden
      style={{ y }}
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_75%_70%_at_60%_40%,black_20%,transparent_80%)]"
    >
      <motion.img
        src={contours}
        alt=""
        width="1600"
        height="1000"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.13 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute -inset-[8%] h-[116%] w-[116%] max-w-none animate-drift object-cover"
      />
    </motion.div>
  );
}

export default Contours;
