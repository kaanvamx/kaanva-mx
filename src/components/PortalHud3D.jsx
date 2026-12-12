import React, { useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function PortalHud3D() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
    restDelta: 0.001,
  });

  const rotateOuter = useTransform(smoothProgress, [0, 1], [0, 240]);
  const rotateInner = useTransform(smoothProgress, [0, 1], [360, 0]);
  const scaleOrb = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.15, 0.95]);

  useEffect(() => {
    document.body.style.overflow = "";
    ["inicio", "nosotros", "servicios", "auditoria", "planes", "contacto"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.style.position = "";
        el.style.top = "";
        el.style.left = "";
        el.style.right = "";
        el.style.bottom = "";
        el.style.overflowY = "";
        el.style.transform = "";
        el.style.opacity = "";
        el.style.filter = "";
        el.style.pointerEvents = "";
        el.style.zIndex = "";
      }
    });
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <motion.div
          style={{ rotate: rotateOuter, scale: scaleOrb }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] rounded-full border border-dashed border-[#71877B]/15 flex items-center justify-center"
        >
          <motion.div
            style={{ rotate: rotateInner }}
            className="w-[500px] h-[500px] rounded-full border border-[#C5A36B]/15"
          />
        </motion.div>
      </div>

      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#71877B] via-[#C5A36B] to-[#71877B] z-50 pointer-events-none"
      />
    </>
  );
}
