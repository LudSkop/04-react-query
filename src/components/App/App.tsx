// import SearchBar from "../SearchBar/SearchBar";
// import { Toaster, toast } from "react-hot-toast";
// import { useState } from "react";
// import type { Movie } from "../../types/movie";
// import { fetchMovies } from "../../services/movieService";
// import MovieGrid from "../MovieGrid/MovieGrid";
// import Loader from "../Loader/Loader";
// import ErrorMessage from "../ErrorMessage/ErrorMessage";
// import MovieModal from "../MovieModal/MovieModal";
// import { useQuery } from "@tanstack/react-query";

// export default function App() {
//   const [movies, setMovies] = useState<Movie[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

//   const handleOpenModal = (movie: Movie) => {
//     setSelectedMovie(movie);
//   };
//   const useMovies = (query: string, page: number) => {
//     return useQuery({
//       queryKey: ["movies", query, page], // ключ кешу, залежить від пошуку і сторінки
//       queryFn: () => fetchMovies(query, page), // наша функція запиту
//       enabled: !!query, // запит виконується тільки якщо query не пустий
//       placeholderData: (prev) => prev, // щоб UI не “мигав” при зміні сторінки
//     });
//   };

//   const handleSearchSubmit = async (query: string) => {
//     setLoading(true); // показуємо лоадер
//     setError(false); // скидаємо помилку перед новим запитом
//     try {
//       const data = await fetchMovies(query, 1);
//       setLoading(false); // ховаємо лоадер після отримання даних
//       if (data.results.length === 0) {
//         toast.error("No movies found for your search query");
//         return;
//       }

//       setMovies(data.results);
//     } catch {
//       setLoading(false);
//       setError(true);
//     }
//   };

//   return (
//     <>
//       <Toaster position="top-center" reverseOrder={false} />
//       <SearchBar onSubmit={handleSearchSubmit} />
//       {loading && <Loader />} {/* показуємо лоадер, якщо loading true */}
//       {error && <ErrorMessage />}
//       {/* показуємо повідомлення про помилку, якщо error true */}
//       {!loading && !error && (
//         <MovieGrid onSelect={handleOpenModal} movies={movies} />
//       )}

//       {selectedMovie && (
//         <MovieModal
//           movie={selectedMovie}
//           onClose={() => setSelectedMovie(null)}
//         />
//       )}
//     </>
//   );
// }

import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import type { Movie } from "../../types/movie";

import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import Pagination from "../ReactPaginateComponent/ReactPaginateComponent";
import { useMovies } from "../../hooks/useMovies";
import { useEffect } from "react";
import { useMemo } from "react";

export default function App() {
  const [query, setQuery] = useState(""); // текст пошуку
  const [page, setPage] = useState(1); // поточна сторінка
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Хук для запиту
  const { data, isLoading, isError, isSuccess } = useMovies(query, page);

  // Фільми та загальна кількість сторінок
  const movies = useMemo(() => data?.results ?? [], [data]);
  const totalPages = data?.total_pages ?? 0;

  const handleOpenModal = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const handleSearchSubmit = (searchQuery: string) => {
    if (!searchQuery) return;
    setQuery(searchQuery);
    setPage(1);
  };
  // useEffect — показує toast після успішного запиту без результатів
  useEffect(() => {
    if (isSuccess && movies.length === 0) {
      toast.error("No movies found for your search query");
    }
  }, [isSuccess, movies]);

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <SearchBar onSubmit={handleSearchSubmit} />

      {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {!isLoading && isSuccess && (
        <>
          {totalPages > 1 && (
            <Pagination
              pageCount={totalPages}
              forcePage={page}
              onPageChange={setPage}
            />
          )}
          <MovieGrid onSelect={handleOpenModal} movies={movies} />
        </>
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}
