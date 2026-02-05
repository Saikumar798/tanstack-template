"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Cloud, Server, GitBranch, Container } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  close: () => void;
}

export function AboutModal({ isOpen, close }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl w-[600px] max-w-[90vw] border border-gray-800 shadow-2xl"
            initial={{ scale: 0.7, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.7, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">About Me</h2>
              <button
                onClick={close}
                className="p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm <span className="text-orange-400 font-semibold">Sai Kumar</span>, a passionate DevOps & AWS Engineer
                with expertise in building scalable cloud infrastructure, automating deployment pipelines,
                and optimizing system reliability.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <Cloud className="w-6 h-6 text-orange-400" />
                  <span className="text-gray-300">AWS & Cloud Architecture</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <GitBranch className="w-6 h-6 text-orange-400" />
                  <span className="text-gray-300">CI/CD Pipelines</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <Container className="w-6 h-6 text-orange-400" />
                  <span className="text-gray-300">Docker & Kubernetes</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <Server className="w-6 h-6 text-orange-400" />
                  <span className="text-gray-300">Infrastructure as Code</span>
                </div>
              </div>

              <p className="text-gray-400 mt-4">
                I believe in automating everything possible and building infrastructure
                that scales seamlessly with business needs.
              </p>
            </div>

            <button
              onClick={close}
              className="mt-8 w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AboutModal;
