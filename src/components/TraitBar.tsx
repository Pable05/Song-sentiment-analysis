"use client";

import { motion } from "framer-motion";

interface TraitBarProps {
  label: string;
  value: number;
  color: string;
  delay?: number;
}

export default function TraitBar({ label, value, color, delay = 0 }: TraitBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-300">{label}</span>
        <span className="font-mono text-zinc-400">{value}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
