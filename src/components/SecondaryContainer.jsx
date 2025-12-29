import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="bg-black w-full">
      <div
        className="
        relative z-10
        -mt-1 sm:-mt-1 md:-mt-2
        px-4 sm:px-8 md:px-12
      "
      >
        <MovieList title={"Now Playing"} movies={movies.nowPlayingMovies} />
        <MovieList title={"Top Rated Series"} movies={movies.topRated} />
        <MovieList title={"Airing Today"} movies={movies.airingToday} />
        <MovieList title={"Popular Movies"} movies={movies.popularMovies} />
        <MovieList title={"Upcoming Movies"} movies={movies.upcomingMovies} />
      </div>
    </div>
  );
};

export default SecondaryContainer;
