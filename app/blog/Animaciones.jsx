"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";

export const SUAVE = [0.22, 1, 0.36, 1];

// Respeta "reducir movimiento" del sistema en todo el blog
export function Movimiento({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Entra desde abajo: al cargar (`alCargar`) o cuando llega a la pantalla
export function Aparecer({ children, delay = 0, y = 28, alCargar = false, className }) {
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(alCargar
        ? { animate: visible }
        : {
            whileInView: visible,
            viewport: { once: true, margin: "0px 0px -60px 0px" },
          })}
      transition={{ duration: 0.7, delay, ease: SUAVE }}
    >
      {children}
    </motion.div>
  );
}

// Palabra de un título que sube desde detrás de una máscara
export function PalabraQueSube({ children, delay = 0, className = "" }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] pt-[0.04em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: SUAVE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// Línea superior que avanza con la lectura
export function BarraLectura() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-[#B2FF00]"
    />
  );
}
