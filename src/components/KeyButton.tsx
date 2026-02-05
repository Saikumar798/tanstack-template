"use client";

import { motion } from "framer-motion";

interface KeyButtonProps {
  label: string;
  keyHint: string;
  onClick: () => void;
}

export function KeyButton({ label, keyHint, onClick }: KeyButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1, boxShadow: "0 0 25px rgba(249, 115, 22, 0.5)" }}
      whileTap={{ scale: 0.95 }}
      className="relative px-8 py-4 bg-gray-900 border border-gray-700 rounded-xl shadow-lg hover:bg-gray-800 hover:border-orange-500/50 transition-colors group"
    >
      <span className="text-white font-semibold text-lg">{label}</span>
      <span className="absolute -top-2 -right-2 bg-orange-500 text-black text-xs font-bold px-2 py-1 rounded-md opacity-80 group-hover:opacity-100">
        {keyHint}
      </span>
    </motion.button>
  );
}

export default KeyButton;
