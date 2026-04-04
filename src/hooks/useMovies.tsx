import { useQuery } from "@tanstack/react-query";
import { fetchMovies } from "../services/movieService";
import type { MovieResponse } from "../services/movieService";

export const useMovies = (query: string, page: number) => {
  return useQuery<MovieResponse>({
    queryKey: ["movies", query, page], // ключ кешу, залежить від пошуку і сторінки
    queryFn: () => fetchMovies(query, page), // наша функція запиту
    enabled: !!query, // запит виконується тільки якщо query не пустий
    placeholderData: (prev) => prev, // щоб UI не “мигав” при зміні сторінки
  });
};
