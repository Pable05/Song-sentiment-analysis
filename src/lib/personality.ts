import type { SpotifyListeningData } from "./spotify";

interface PersonalityResult {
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

const PERSONALITY_TYPES = [
  {
    type: "The Energizer",
    emoji: "\u26A1",
    tagline: "You live life at full volume",
    match: (e: number, d: number, v: number) => e > 70 && d > 60 && v > 50,
  },
  {
    type: "The Groove Master",
    emoji: "\uD83D\uDD7A",
    tagline: "Your life has a rhythm and everyone wants to dance to it",
    match: (e: number, d: number) => d > 75 && e > 50,
  },
  {
    type: "The Sunshine Soul",
    emoji: "\u2600\uFE0F",
    tagline: "You radiate warmth through every beat",
    match: (_e: number, _d: number, v: number) => v > 70,
  },
  {
    type: "The Deep Diver",
    emoji: "\uD83C\uDF0A",
    tagline: "You explore the depths where others fear to swim",
    match: (_e: number, _d: number, _v: number, a: number, i: number) => a > 60 || i > 40,
  },
  {
    type: "The Night Owl",
    emoji: "\uD83C\uDF19",
    tagline: "Your playlist is a late-night confessional",
    match: (e: number, _d: number, v: number) => e < 40 && v < 40,
  },
  {
    type: "The Melancholic Poet",
    emoji: "\uD83C\uDFB5",
    tagline: "You find beauty in the bittersweet",
    match: (_e: number, _d: number, v: number, a: number) => v < 35 && a > 40,
  },
  {
    type: "The Adventurer",
    emoji: "\uD83C\uDF0D",
    tagline: "Your ears know no boundaries",
    match: () => true,
  },
] as const;

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function toScore(value: number): number {
  return Math.round(value * 100);
}

function getTopGenres(genres: string[], limit: number = 5): string[] {
  const counts = new Map<string, number>();
  for (const g of genres) {
    counts.set(g, (counts.get(g) || 0) + 1);
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([genre]) => genre);
}

function getMoodProfile(valence: number, energy: number): string {
  if (valence > 65 && energy > 65) return "Euphoric & Uplifting";
  if (valence > 65 && energy <= 65) return "Chill & Content";
  if (valence <= 65 && valence > 35 && energy > 65) return "Intense & Driven";
  if (valence <= 65 && valence > 35 && energy <= 65) return "Reflective & Balanced";
  if (valence <= 35 && energy > 65) return "Angsty & Raw";
  return "Melancholic & Introspective";
}

function getListeningStyle(acousticness: number, instrumentalness: number, tempo: number): string {
  if (acousticness > 60) return "Acoustic Purist";
  if (instrumentalness > 30) return "Instrumental Explorer";
  if (tempo > 70) return "High-Tempo Thrill Seeker";
  return "Vocal Enthusiast";
}

function getAdventureScore(genres: string[]): number {
  const uniqueGenres = new Set(genres);
  return Math.min(100, Math.round((uniqueGenres.size / Math.max(genres.length, 1)) * 150));
}

export function analyzePersonality(data: SpotifyListeningData): PersonalityResult {
  const features = data.audioFeatures;

  const energy = toScore(avg(features.map((f) => f.energy)));
  const danceability = toScore(avg(features.map((f) => f.danceability)));
  const valence = toScore(avg(features.map((f) => f.valence)));
  const acousticness = toScore(avg(features.map((f) => f.acousticness)));
  const instrumentalness = toScore(avg(features.map((f) => f.instrumentalness)));
  const rawTempo = avg(features.map((f) => f.tempo));
  const tempo = Math.min(100, Math.round((rawTempo / 200) * 100));

  const personality = PERSONALITY_TYPES.find((p) =>
    p.match(energy, danceability, valence, acousticness, instrumentalness)
  )!;

  const topGenres = getTopGenres(data.genres);
  const moodProfile = getMoodProfile(valence, energy);
  const listeningStyle = getListeningStyle(acousticness, instrumentalness, tempo);
  const adventureScore = getAdventureScore(data.genres);

  return {
    personalityType: personality.type,
    personalityEmoji: personality.emoji,
    tagline: personality.tagline,
    energy,
    danceability,
    valence,
    acousticness,
    instrumentalness,
    tempo,
    topGenres,
    moodProfile,
    listeningStyle,
    adventureScore,
    topArtists: data.topArtists.slice(0, 5).map((a) => a.name),
    topTracks: data.topTracks.slice(0, 5).map((t) => `${t.name} - ${t.artists[0]?.name}`),
  };
}
