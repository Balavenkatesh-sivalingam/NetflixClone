import React from "react";
import { IMAGE_CDN } from "../../utils/constants";
import { useNavigate, useLocation } from "react-router-dom";
import { toggleSearchView } from "../../utils/searchSlice";
import { useDispatch } from "react-redux";

const MovieCard = ({ posterPath, movieId, mediaType }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  if (!posterPath) return null;

  const handleMoreInfo = () => {
    navigate(`/movie/${movieId}`, {
      state: { from: location, mediaType },
    });
    dispatch(toggleSearchView());
  };

  return (
    <div className="relative flex-shrink-0 pr-2 sm:pr-4 pointer-events-none">
      <div
        className="
          relative
          w-30 sm:w-36 md:w-44 lg:w-45
          rounded-lg
          overflow-hidden
          transition-transform duration-300 ease-out
          hover:scale-110
          hover:z-10
          pointer-events-auto
        "
      >
        <img
          className="w-full h-full object-cover"
          src={IMAGE_CDN + posterPath}
          alt="Movie Poster"
        />

        <div
          className="
            absolute inset-0
            bg-black/70
            opacity-0
            hover:opacity-100
            transition-opacity duration-1500
            flex items-center justify-center
          "
        >
          <button
            onClick={handleMoreInfo}
            className="
              px-4 py-2
              bg-white/60 text-black
              text-sm font-semibold
              rounded
              hover:bg-white
              pointer-events-auto
              cursor-pointer
            "
          >
            ℹ More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
