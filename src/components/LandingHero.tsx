"use client";

import { motion } from "framer-motion";
import LoginButton from "./LoginButton";

const FLOATING_NOTES = [
  { emoji: "\uD83C\uDFB5", x: "10%", y: "20%", delay: 0 },
  { emoji: "\uD83C\uDFB6", x: "85%", y: "15%", delay: 0.5 },
  { emoji: "\uD83C\uDFA7", x: "75%", y: "70%", delay: 1 },
  { emoji: "\uD83C\uDFB9", x: "15%", y: "75%", delay: 1.5 },
  { emoji: "\uD83C\uDFB8", x: "90%", y: "45%", delay: 0.8 },
];

export default function LandingHero() {
  return (
    <div className="relative flex min-h-[calc(100vh-73px)] flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-black to-black" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(29,185,84,0.08)_0%,_transparent_70%)]" />

      {/* Floating emojis */}
      {FLOATING_NOTES.map((note, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute text-4xl opacity-20"
          style={{ left: note.x, top: note.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: note.delay,
          }}
        >
          {note.emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
            Discover Your
            <br />
            <span className="bg-gradient-to-r from-[#1DB954] to-[#1ed760] bg-clip-text text-transparent">
              Music Personality
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mb-10 max-w-xl text-lg text-zinc-400 sm:text-xl"
        >
          Connect your Spotify account and get an AI-powered breakdown of your
          listening personality. See your audio DNA, discover your vibe, and
          share it with friends.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <LoginButton />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-8"
        >
          {[
            { label: "Personality Type", desc: "Based on your audio features" },
            { label: "Audio DNA", desc: "Energy, vibe, danceability & more" },
            { label: "Shareable Card", desc: "Show off your music taste" },
          ].map((feature) => (
            <div key={feature.label} className="text-center">
              <h3 className="text-sm font-semibold text-[#1DB954]">{feature.label}</h3>
              <p className="mt-1 text-xs text-zinc-500">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
