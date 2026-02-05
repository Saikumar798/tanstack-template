"use client";

import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { KeyButton } from "./KeyButton";
import { AboutModal } from "./AboutModal";
import { ProjectsModal } from "./ProjectsModal";
import { ContactModal } from "./ContactModal";
import { Keyboard } from "lucide-react";

type ModalType = "about" | "projects" | "contact" | null;

export function KeyboardHero() {
  const [active, setActive] = useState<ModalType>(null);
  const [isSplineLoading, setIsSplineLoading] = useState(true);

  // Keyboard event handler
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    // Don't trigger if user is typing in an input field
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }

    const key = event.key.toLowerCase();

    switch (key) {
      case "a":
        setActive("about");
        break;
      case "p":
        setActive("projects");
        break;
      case "c":
        setActive("contact");
        break;
      case "escape":
        setActive(null);
        break;
    }
  }, []);

  // Add keyboard event listeners
  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  const closeModal = () => setActive(null);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden relative">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-radial from-orange-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-radial from-red-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
            Sai Kumar
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-light">
            DevOps & Cloud Engineer
          </p>
        </motion.div>

        {/* Keyboard instruction */}
        <motion.div
          className="flex items-center gap-2 text-gray-500 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Keyboard className="w-5 h-5" />
          <span>Press the keys or click buttons to explore</span>
        </motion.div>

        {/* Keyboard Keys */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <KeyButton label="About" keyHint="A" onClick={() => setActive("about")} />
          <KeyButton label="Projects" keyHint="P" onClick={() => setActive("projects")} />
          <KeyButton label="Contact" keyHint="C" onClick={() => setActive("contact")} />
        </motion.div>

        {/* 3D Keyboard */}
        <motion.div
          className="w-full max-w-[900px] h-[400px] md:h-[500px] relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {isSplineLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-2xl">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400">Loading 3D Keyboard...</p>
              </div>
            </div>
          )}
          <Spline
            scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
            onLoad={() => setIsSplineLoading(false)}
          />
        </motion.div>

        {/* Footer hint */}
        <motion.p
          className="mt-8 text-gray-600 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Built with React, TanStack, Framer Motion & Spline
        </motion.p>
      </div>

      {/* Modals */}
      <AboutModal isOpen={active === "about"} close={closeModal} />
      <ProjectsModal isOpen={active === "projects"} close={closeModal} />
      <ContactModal isOpen={active === "contact"} close={closeModal} />
    </section>
  );
}

export default KeyboardHero;
