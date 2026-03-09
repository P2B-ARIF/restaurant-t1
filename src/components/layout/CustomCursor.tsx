"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Smooth springs for cursor position
  const springConfigInner = { damping: 40, stiffness: 400, mass: 0.1 };
  const springConfigOuter = { damping: 30, stiffness: 200, mass: 0.2 };
  
  const cursorXInner = useSpring(-100, springConfigInner);
  const cursorYInner = useSpring(-100, springConfigInner);
  const cursorXOuter = useSpring(-100, springConfigOuter);
  const cursorYOuter = useSpring(-100, springConfigOuter);

  useEffect(() => {
    // Only show on non-touch devices
    const checkIsDesktop = () => {
      setIsDesktop(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    };
    checkIsDesktop();
    window.addEventListener("resize", checkIsDesktop);
    return () => window.removeEventListener("resize", checkIsDesktop);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const updateMousePosition = (e: MouseEvent) => {
      cursorXInner.set(e.clientX);
      cursorYInner.set(e.clientY);
      cursorXOuter.set(e.clientX);
      cursorYOuter.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.getAttribute("role") === "button" ||
        target.closest("[role='button']")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDesktop, cursorXInner, cursorYInner, cursorXOuter, cursorYOuter]);

  if (!isDesktop) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-gold rounded-full pointer-events-none z-[9999] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXInner,
          y: cursorYInner,
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-9 h-9 border-2 border-gold/50 rounded-full pointer-events-none z-[9998] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorXOuter,
          y: cursorYOuter,
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.6 : 1,
          backgroundColor: isHovering ? "rgba(201, 168, 76, 0.1)" : "rgba(201, 168, 76, 0)",
          borderColor: isHovering ? "rgba(201, 168, 76, 1)" : "rgba(201, 168, 76, 0.5)",
        }}
        transition={{ duration: 0.2 }}
      >
        <motion.span
          className="font-body text-[8px] uppercase tracking-widest text-gold opacity-0 mt-[1px]"
          animate={{ opacity: isHovering ? 1 : 0 }}
          transition={{ duration: 0.2, delay: isHovering ? 0.1 : 0 }}
        >
          View
        </motion.span>
      </motion.div>
    </>
  );
}
