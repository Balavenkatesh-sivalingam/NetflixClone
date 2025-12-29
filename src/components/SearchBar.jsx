import React, { useRef, useState } from "react";
import { API_OPTIONS } from "../../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addMovieResults } from "../../utils/searchSlice";
import { Link, useLocation } from "react-router-dom";

const SearchBar = () => {
  const searchText = useRef(null);
  const dispatch = useDispatch();
  const location = useLocation();

  const moviesResult = useSelector(
    (store) => store.search?.results || []
  );

  const [isLoading, setIsLoading] = useState(false);

  const handleSearchClick = async () => {
    const query = searchText.current.value;
    if (!query) return;

    try {
      setIsLoading(true);
      const results = await searchMovie(query);
      dispatch(addMovieResults(results));
    } catch (error) {
      console.error("Error fetching movies:", error);
    } finally {
      setIsLoading(false);
      searchText.current.value = "";
    }
  };

  const searchMovie = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  return (
    <div className="pt-[10%] flex flex-col items-center">
      {/* Search Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-[80%] mt-20 sm:w-3/ md:w-1/2 bg-black grid grid-cols-12 rounded-lg"
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 col-span-12 sm:col-span-9 bg-white rounded-xl outline-none"
          placeholder="What would you like to watch today?"
        />

        <button
          className="py-4 px-4 m-4 bg-red-700 text-white rounded-lg cursor-pointer col-span-12 sm:col-span-3 hover:bg-red-800"
          onClick={handleSearchClick}
        >
          Search
        </button>
      </form>

      {/* Loading */}
      {isLoading && (
        <div className="mt-8 text-white text-lg animate-pulse">
          Loading movies...
        </div>
      )}

      {/* Movies Grid */}
      <div className="w-full px-4 sm:px-8 md:px-16 lg:px-24 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {moviesResult.map((movie) => (
            <div
              key={movie.id}
              className="relative group hover:scale-105 transition-transform duration-300"
            >
              {movie.poster_path ? (
                <img
                  className="rounded-lg w-full h-full object-cover"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              ) : (
                <div className="h-[300px] bg-gray-800 flex items-center justify-center text-white text-sm rounded-lg">
                  No Image
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 rounded-lg">
                <h3 className="text-white text-sm font-semibold">
                  {movie.title}
                </h3>
                <p className="text-yellow-400 text-xs">
                  ⭐ {movie.vote_average?.toFixed(1)}
                </p>

                <Link
                  to={`/movie/${movie.id}`}
                  className="flex justify-center mt-2"
                  state={{
                    from: {
                      pathname: location.pathname,
                      search: location.search,
                    },
                  }}
                >
                  <button
                    className="bg-blue-500 text-white font-semibold px-5 py-2 rounded-lg shadow-md cursor-pointer
                    hover:bg-blue-800 hover:shadow-lg transition-all duration-300"
                  >
                    Read More →
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
