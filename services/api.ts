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
    try {
      const response: AxiosResponse<SongFeedResponse> =
        await apiClient.get("/songs/feed");
      return response.data;
    } catch (error: any) {
      //error for devs
      console.error("API Call Failed:", error.response?.data || error.message);
      //throw error for components
      throw new Error(
        error.response?.data?.message || "Could not load song feed.",
      );
    }
  },
};
