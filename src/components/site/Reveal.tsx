import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUpVariants, motionEase, reducedMotionVariants } from "./motion";

const variants: Variants = {
  hidden: fadeUpVariants.hidden,
  visible: fadeUpVariants.visible,
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduceMotion ? reducedMotionVariants : variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay, ease: motionEase }}
    >
      {children}
    </motion.div>
  );
}
