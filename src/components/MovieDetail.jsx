import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../../utils/constants";
import { addDetailedMovie } from "../../utils/searchSlice";
import useMovieTrailer from "../hooks/useMovieTrailer";

const MovieDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const mediaType = location.state?.mediaType || "movie";

  const detailedMovie = useSelector(
    (store) => store.search?.detailedMovie
  );

  const trailer = useSelector(
    (store) => store.movies.trailers[`${mediaType}_${id}`]
  );

  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  // fetch trailer (cached by mediaType + id)
  useMovieTrailer(id, mediaType);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        dispatch(addDetailedMovie(null));

        const res = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${id}?language=en-US`,
          API_OPTIONS
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        dispatch(addDetailedMovie(data));
      } catch (error) {
        console.error("Error fetching details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id, mediaType, dispatch]);

  const handleBack = () => {
    if (location.state?.from) {
      const { pathname, search } = location.state.from;
      navigate(pathname + search);
    } else {
      navigate("/browse");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600"></div>
      </div>
    );
  }

  if (!detailedMovie) {
    return (
      <p className="text-center mt-10 text-white">
        Movie not found
      </p>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      
      {/* HERO SECTION */}
      <div className="relative h-[60vh] sm:h-[70vh] w-full bg-black overflow-hidden">

        {/* Trailer OR Background Image */}
        {showTrailer && trailer ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&controls=1`}
            title={trailer.name}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={`https://image.tmdb.org/t/p/original${
                detailedMovie.backdrop_path || detailedMovie.poster_path
              }`}
              alt={detailedMovie.title || detailedMovie.name}
              className="absolute inset-0 w-full h-full object-fill
              "
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          </>
        )}

        {showTrailer && (
          <button
            onClick={() => setShowTrailer(false)}
            className="absolute top-34 right-4 cursor-pointer md:top-30 md:right-8 lg:top-24 lg:right-8 z-30 bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-500 transition"
          >
            ✕ Close
          </button>
        )}

        {/* Hero Content */}
        {!showTrailer && (
          <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex flex-col justify-end pb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
              {detailedMovie.title || detailedMovie.name}
            </h1>

            <p className="max-w-2xl text-sm sm:text-base text-gray-300 mb-6 line-clamp-1">
              {detailedMovie.overview}
            </p>

            <div className="flex flex-wrap gap-3">
              {trailer && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="px-6 py-2 bg-white text-black cursor-pointer font-semibold rounded hover:bg-gray-200"
                >
                  ▶ Play Trailer
                </button>
              )}

              <button
                onClick={handleBack}
                className="px-6 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 cursor-pointer"
              >
                ← Back
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DETAILS SECTION */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-4">
            About this movie
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {detailedMovie.overview}
          </p>
        </div>

        {/* Right */}
        <div className="space-y-3 text-sm text-gray-300">
          <p>
            <span className="text-gray-400">Release:</span>{" "}
            {detailedMovie.release_date || detailedMovie.first_air_date}
          </p>
          <p>
            <span className="text-gray-400">Genres:</span>{" "}
            {detailedMovie.genres?.map((g) => g.name).join(", ")}
          </p>
          <p>
            <span className="text-gray-400">Runtime:</span>{" "}
            {detailedMovie.runtime
              ? `${detailedMovie.runtime} mins`
              : detailedMovie.episode_run_time?.[0]
              ? `${detailedMovie.episode_run_time[0]} mins`
              : "N/A"}
          </p>
          <p>
            <span className="text-gray-400">Language:</span>{" "}
            {detailedMovie.original_language?.toUpperCase()}
          </p>
          <p>
            <span className="text-gray-400">Rating:</span>{" "}
            ⭐ {detailedMovie.vote_average}
          </p>
          <p>
            <span className="text-gray-400">Votes:</span>{" "}
            {detailedMovie.vote_count}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
