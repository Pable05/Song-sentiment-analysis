const SPOTIFY_API = "https://api.spotify.com/v1";

interface SpotifyArtist {
  id: string;
  name: string;
  genres: string[];
}

interface SpotifyTrack {
  id: string;
  name: string;
  artists: { name: string }[];
}

interface AudioFeatures {
  danceability: number;
  energy: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  tempo: number;
}

export interface SpotifyListeningData {
  topArtists: SpotifyArtist[];
  topTracks: SpotifyTrack[];
  audioFeatures: AudioFeatures[];
  genres: string[];
}

async function spotifyFetch<T>(endpoint: string, accessToken: string): Promise<T> {
  const res = await fetch(`${SPOTIFY_API}${endpoint}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw new Error(`Spotify API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export async function getListeningData(accessToken: string): Promise<SpotifyListeningData> {
  const [topArtistsRes, topTracksRes] = await Promise.all([
    spotifyFetch<{ items: SpotifyArtist[] }>(
      "/me/top/artists?limit=50&time_range=medium_term",
      accessToken
    ),
    spotifyFetch<{ items: SpotifyTrack[] }>(
      "/me/top/tracks?limit=50&time_range=medium_term",
      accessToken
    ),
  ]);

  const topArtists = topArtistsRes.items;
  const topTracks = topTracksRes.items;

  const trackIds = topTracks.map((t) => t.id).join(",");
  const audioFeaturesRes = await spotifyFetch<{ audio_features: AudioFeatures[] }>(
    `/audio-features?ids=${trackIds}`,
    accessToken
  );

  const genres = topArtists.flatMap((a) => a.genres);

  return {
    topArtists,
    topTracks,
    audioFeatures: audioFeaturesRes.audio_features.filter(Boolean),
    genres,
  };
}
