import axios from "axios";
import { type Movie } from "../types/movie";

export interface MovieResponse {
  results: Movie[];
  total_pages: number;
}
const KEY_API = import.meta.env.VITE_TMDB_API_KEY;

export const fetchMovies = async (
  query: string,
  page: number,
): Promise<MovieResponse> => {
  const response = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: {
        query,
        page,
      },
      headers: {
        Authorization: `Bearer ${KEY_API}`,
      },
    },
  );

  return response.data;
};
