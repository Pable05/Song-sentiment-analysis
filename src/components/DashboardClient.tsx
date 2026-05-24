"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import PersonalityCard from "./PersonalityCard";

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

interface DashboardClientProps {
  existingPersonality: PersonalityData | null;
  userName?: string | null;
}

export default function DashboardClient({
  existingPersonality,
  userName,
}: DashboardClientProps) {
  const [personality, setPersonality] = useState<PersonalityData | null>(
    existingPersonality
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/analyze", { method: "POST" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setPersonality(data.personality);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center px-6 py-12">
      {!personality ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center text-center"
        >
          <h1 className="mb-4 text-4xl font-extrabold">
            Ready to discover your
            <br />
            <span className="bg-gradient-to-r from-[#1DB954] to-[#1ed760] bg-clip-text text-transparent">
              Music Personality?
            </span>
          </h1>
          <p className="mb-8 max-w-md text-zinc-400">
            We&apos;ll analyze your top tracks and artists to build your unique
            listening personality profile.
          </p>

          <button
            onClick={analyze}
            disabled={loading}
            className="group relative inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-8 py-4 text-base font-semibold text-black transition-all hover:scale-105 hover:bg-[#1ed760] hover:shadow-[0_0_30px_rgba(29,185,84,0.4)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <svg
                  className="h-5 w-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing your taste...
              </>
            ) : (
              "Analyze My Listening"
            )}
          </button>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-red-400"
            >
              {error}
            </motion.p>
          )}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-6">
          <PersonalityCard personality={personality} userName={userName} />

          <button
            onClick={analyze}
            disabled={loading}
            className="rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white disabled:opacity-50"
          >
            {loading ? "Re-analyzing..." : "Re-analyze"}
          </button>
        </div>
      )}
    </div>
  );
}
