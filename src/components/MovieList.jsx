import React, { useRef } from "react";
import MovieCard from "./MovieCard";
import { detectMediaType } from "../../utils/detectMediaType";

const MovieList = ({ title, movies }) => {
  const scrollRef = useRef(null);
  if (!movies) return null;

  const scroll = (direction) => {
    const amount =
      window.innerWidth < 640 ? 300 : window.innerWidth < 1024 ? 450 : 600;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mb-6 sm:mb-8 relative group">
      <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white mb-2 sm:mb-3">
        {title}
      </h1>

      <button
        onClick={() => scroll("left")}
        className="hidden md:group-hover:flex absolute left-0 top-1/2 -translate-y-1/2 z-20
        bg-white/70 hover:bg-white text-black h-20 w-10 lg:h-24 lg:w-12 text-2xl cursor-pointer
        items-center justify-center transition"
      >
        ❮
      </button>

      <div
        ref={scrollRef}
        className="flex gap-2 sm:gap-3 md:gap-4 overflow-x-auto scroll-smooth no-scrollbar px-1"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            posterPath={movie.poster_path}
            movieId={movie.id}
            mediaType={detectMediaType(movie)}
          />
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="hidden md:group-hover:flex absolute right-0 top-1/2 -translate-y-1/2 z-20
        bg-white/70 hover:bg-white text-black h-20 w-10 lg:h-24 lg:w-12 text-2xl cursor-pointer
        items-center justify-center transition"
      >
        ❯
      </button>
    </div>
  );
};

export default MovieList;
