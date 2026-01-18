import { SongFeedResponse } from "@/types/types";
import axios, { AxiosInstance, AxiosResponse } from "axios";

//connect to backend
const apiClient: AxiosInstance = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

//configure backend routes
export const api = {
  getSongs: async (): Promise<SongFeedResponse> => {
    const response: AxiosResponse<SongFeedResponse> =
      await apiClient.get("/songs/feed");
    return response.data;
  },
};
