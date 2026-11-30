import { useEffect, useState } from "react";
import { API_URL, IMAGE_PATH } from "../constants";
import type { IMovie } from "../types/movie";
import { Star } from "lucide-react";
import TrailerModal from "./TrailerModal";
import type { TDMBVideo } from "../types/TDMBVideo";

const MovieList = ({ searchTerm }: { searchTerm: string }) => {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [selectedMovieTitle, setSelectedMovieTitle] = useState("");
  const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);

  const handleSelectMovie = async (movie: { id: number; title: string }) => {
    setSelectedMovieTitle(movie.title);
    setTrailerKey(null);
    setIsLoadingTrailer(true);
    setIsModalOpen(true);

    try {
      const response = await fetch(
        `${API_URL}/movie/${movie.id}/videos?language=en-US`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error(`TMDB Error: ${response.status}`);
      }

      const data = await response.json();
      const videos: TDMBVideo[] = data.results || [];

      const trailer =
        videos.find(
          (v) => v.site === "YouTube" && v.type === "Trailer" && v.official,
        ) ||
        videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
        videos.find((v) => v.site === "YouTube" && v.type === "Teaser");

      setTrailerKey(trailer ? trailer.key : null);
    } catch (err) {
      console.error("Lỗi khi tải trailer:", err);
      setTrailerKey(null);
    } finally {
      setIsLoadingTrailer(false);
    }
  };

  const fetchMovies = async (query = "") => {
    try {
      const response = await fetch(
        query
          ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}`
          : `${API_URL}/discover/movie`,

        {
          headers: {
            accept: "application/json",

            Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`,
          },
        },
      );

      const data = await response.json();

      setMovies(data.results || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(
      () => {
        fetchMovies(searchTerm);
      },
      searchTerm ? 500 : 0,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  if (movies.length === 0) {
    return (
      <div className="flex items-center justify-center flex-col mt-8">
        <span className="text-5xl">🎥</span>
        <h2 className="mt-4 text-xl font-semibold text-concrete">
          No movies found
        </h2>
        <p className="mt-1 text-sm text-waterloo">
          No results for <span className="text-buttercup">{searchTerm}</span>.
          Try a different search.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl m-auto px-6 mt-4">
      <div className="flex justify-between mb-6 items-center">
        <h1 className="text-2xl font-bold text-concrete">Popular Movies</h1>
        <p className="text-sm text-waterloo">{movies.length} movies</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() =>
              handleSelectMovie({ id: movie.id, title: movie.title })
            }
            className="cursor-pointer group relative rounded-lg overflow-hidden bg-zinc-900 transition-transform duration-300 hover:scale-105"
          >
            <div className="overflow-hidden">
              <img
                className="hover:scale-110 duration-500 w-full transition-transform"
                src={
                  movie.poster_path
                    ? `${IMAGE_PATH}${movie.poster_path}`
                    : "placeholder-image.svg"
                }
              />
            </div>
            <div className="p-4">
              <div className="flex gap-2 mv-2 ">
                <Star className="h-3.5 w-3.5 text-buttercup fill-current" />
                <span className="text-buttercup font-semibold text-xs">
                  {movie.vote_average.toFixed(1)}
                </span>
              </div>
              <h3 className="text-sm font-semibold leading-tight line-clamp-1 text-concrete">
                {movie.title}
              </h3>
              <span className="text-xs mt-0.5 text-waterloo">
                {movie.release_date}
              </span>
            </div>
          </div>
        ))}
      </div>
      <TrailerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        trailerKey={trailerKey}
        movieTitle={selectedMovieTitle}
        isLoading={isLoadingTrailer}
      />
    </div>
  );
};

export default MovieList;
