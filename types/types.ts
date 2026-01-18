import { Double } from "react-native/Libraries/Types/CodegenTypes";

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
  danceability: Double;
  energy: Double;
  valence: Double;
  acousticness: Double;
  instrumentalness: Double;
  speechiness: Double;
  tempo: Double;
  key: string;
  mode: number;
}

export interface SongFeedResponse {
  tracks: Track[];
}
