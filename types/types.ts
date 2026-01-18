export interface Track {
  id: string;
  name: string;
  artistName: string;
  albumName: string;
  albumImageUrl: string;
  previewUrl: string;
  durationMs: number;
  audioFeatures: AudioFeatures;
}

export interface AudioFeatures {
  danceability: number;
  energy: number;
  valence: number;
  acousticness: number;
  instrumentalness: number;
  speechiness: number;
  tempo: number;
  key: string;
  mode: number;
}

export interface SongFeedResponse {
  tracks: Track[];
}
