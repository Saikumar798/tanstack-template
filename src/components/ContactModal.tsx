"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Linkedin, Github, MapPin } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  close: () => void;
}

export function ContactModal({ isOpen, close }: ContactModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl w-[500px] max-w-[90vw] border border-gray-800 shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">Contact</h2>
              <button
                onClick={close}
                className="p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <p className="text-gray-300 text-lg mb-6">
              Let's connect for DevOps & Cloud opportunities!
            </p>

            <div className="space-y-4">
              <motion.a
                href="mailto:saikumar@example.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-colors group"
              >
                <div className="p-3 bg-orange-500/20 rounded-lg">
                  <Mail className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-white group-hover:text-orange-400 transition-colors">
                    saikumar@example.com
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="https://linkedin.com/in/saikumar"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-colors group"
              >
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">LinkedIn</p>
                  <p className="text-white group-hover:text-blue-400 transition-colors">
                    linkedin.com/in/saikumar
                  </p>
                </div>
              </motion.a>

              <motion.a
                href="https://github.com/saikumar"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-colors group"
              >
                <div className="p-3 bg-gray-500/20 rounded-lg">
                  <Github className="w-6 h-6 text-gray-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">GitHub</p>
                  <p className="text-white group-hover:text-gray-300 transition-colors">
                    github.com/saikumar
                  </p>
                </div>
              </motion.a>

              <div className="flex items-center gap-4 p-4 bg-gray-800/50 rounded-xl border border-gray-700">
                <div className="p-3 bg-green-500/20 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-white">Open to Remote Work</p>
                </div>
              </div>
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

export default ContactModal;
