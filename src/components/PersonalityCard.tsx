"use client";

import { motion } from "framer-motion";
import TraitBar from "./TraitBar";
import ShareButtons from "./ShareButtons";

interface PersonalityData {
  id: string;
  personalityType: string;
  personalityEmoji: string;
  tagline: string;
  energy: number;
  danceability: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  tempo: number;
  topGenres: string[];
  moodProfile: string;
  listeningStyle: string;
  adventureScore: number;
  topArtists: string[];
  topTracks: string[];
}

interface PersonalityCardProps {
  personality: PersonalityData;
  userName?: string | null;
  showShare?: boolean;
}

const TRAIT_COLORS = {
  energy: "linear-gradient(90deg, #f97316, #ef4444)",
  danceability: "linear-gradient(90deg, #a855f7, #ec4899)",
  valence: "linear-gradient(90deg, #1DB954, #34d399)",
  acousticness: "linear-gradient(90deg, #3b82f6, #06b6d4)",
  instrumentalness: "linear-gradient(90deg, #8b5cf6, #6366f1)",
  tempo: "linear-gradient(90deg, #f59e0b, #f97316)",
};

export default function PersonalityCard({
  personality,
  userName,
  showShare = true,
}: PersonalityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-2xl"
    >
      {/* Header */}
      <div className="rounded-t-3xl bg-gradient-to-br from-[#0f0f23] via-[#1a1a3e] to-[#2d1b69] p-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="mb-4 text-7xl"
        >
          {personality.personalityEmoji}
        </motion.div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-2 bg-gradient-to-r from-[#1DB954] to-[#1ed760] bg-clip-text text-4xl font-extrabold text-transparent"
        >
          {personality.personalityType}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-zinc-400"
        >
          {personality.tagline}
        </motion.p>
        {userName && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-2 text-sm text-zinc-500"
          >
            {userName}&apos;s Music Personality
          </motion.p>
        )}
      </div>

      {/* Stats */}
      <div className="space-y-6 bg-zinc-900/90 p-8">
        <div className="grid grid-cols-3 gap-4 text-center">
          <StatBadge label="Mood" value={personality.moodProfile} delay={0.3} />
          <StatBadge label="Style" value={personality.listeningStyle} delay={0.4} />
          <StatBadge label="Adventure" value={`${personality.adventureScore}/100`} delay={0.5} />
        </div>

        {/* Trait Bars */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Audio DNA
          </h3>
          <TraitBar label="Energy" value={personality.energy} color={TRAIT_COLORS.energy} delay={0.3} />
          <TraitBar label="Danceability" value={personality.danceability} color={TRAIT_COLORS.danceability} delay={0.4} />
          <TraitBar label="Positivity" value={personality.valence} color={TRAIT_COLORS.valence} delay={0.5} />
          <TraitBar label="Acousticness" value={personality.acousticness} color={TRAIT_COLORS.acousticness} delay={0.6} />
          <TraitBar label="Instrumentalness" value={personality.instrumentalness} color={TRAIT_COLORS.instrumentalness} delay={0.7} />
          <TraitBar label="Tempo" value={personality.tempo} color={TRAIT_COLORS.tempo} delay={0.8} />
        </div>

        {/* Top Genres */}
        {personality.topGenres.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Top Genres
            </h3>
            <div className="flex flex-wrap gap-2">
              {personality.topGenres.map((genre) => (
                <span
                  key={genre}
                  className="rounded-full bg-zinc-800 px-3 py-1 text-sm text-zinc-300"
                >
                  {genre}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Top Artists & Tracks */}
        <div className="grid gap-6 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0 }}
          >
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Top Artists
            </h3>
            <ol className="space-y-1">
              {personality.topArtists.map((artist, i) => (
                <li key={artist} className="text-sm text-zinc-300">
                  <span className="mr-2 text-zinc-600">{i + 1}.</span>
                  {artist}
                </li>
              ))}
            </ol>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 }}
          >
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Top Tracks
            </h3>
            <ol className="space-y-1">
              {personality.topTracks.map((track, i) => (
                <li key={track} className="text-sm text-zinc-300">
                  <span className="mr-2 text-zinc-600">{i + 1}.</span>
                  {track}
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>

      {/* Share */}
      {showShare && (
        <div className="rounded-b-3xl bg-zinc-900/90 px-8 pb-8">
          <ShareButtons personalityId={personality.id} personalityType={personality.personalityType} />
        </div>
      )}
    </motion.div>
  );
}

function StatBadge({ label, value, delay }: { label: string; value: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="rounded-xl bg-zinc-800/50 p-3"
    >
      <p className="text-xs text-zinc-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-zinc-200">{value}</p>
    </motion.div>
  );
}
