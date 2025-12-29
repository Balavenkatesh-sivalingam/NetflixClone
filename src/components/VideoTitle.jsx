import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useMovieTrailer from "../hooks/useMovieTrailer";
import { useDispatch, useSelector } from "react-redux";
import { IMAGE_CDN } from "../../utils/constants";
import VideoBackground from "./VideoBackground";
import { toggleSearchView } from "../../utils/searchSlice";
import { detectMediaType } from "../../utils/detectMediaType";

const VideoTitle = ({ movie }) => {
  const { id, name, overview, backdrop_path, poster_path } = movie;

  
  const mediaType = detectMediaType(movie);

  const navigate = useNavigate();
  const location = useLocation();
  const [showTrailer, setShowTrailer] = useState(false);
  const dispatch = useDispatch();

  useMovieTrailer(id, mediaType);

  const trailer = useSelector(
    (store) => store.movies.trailers[`${mediaType}_${id}`]
  );

  const backgroundImage = `${IMAGE_CDN}${backdrop_path ?? poster_path}`;

  const handleInfo = () => {
    navigate(`/movie/${id}`, {
      state: { from: location, mediaType },
    });
    dispatch(toggleSearchView());
  };

  return (
    <div className="relative w-screen aspect-video text-white overflow-hidden">
      {showTrailer ? (
        <VideoBackground movieId={id} mediaType={mediaType} />
      ) : (
        <>
          <img
            src={backgroundImage}
            alt={name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
        </>
      )}

      {!showTrailer && (
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="px-4 sm:px-8 md:px-24 max-w-xl md:max-w-3xl space-y-4 md:space-y-6">
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
              {name}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-200 line-clamp-3">
              {overview}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              {trailer && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center justify-center cursor-pointer gap-2 bg-white/70 text-black text-base md:text-lg 
                  font-semibold rounded-md px-7 py-3 hover:bg-white transition"
                >
                  ▶ Play
                </button>
              )}

              <button
                onClick={handleInfo}
                className="flex items-center justify-center cursor-pointer gap-2 bg-gray-700/80 text-white text-base 
                md:text-lg font-semibold rounded-md px-6 py-3 hover:bg-gray-500 transition"
              >
                ℹ More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {showTrailer && (
        <button
          onClick={() => setShowTrailer(false)}
          className="cursor-pointer absolute top-34 right-4 md:top-30 md:right-8 lg:top-30 lg:right-14 z-30 bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-500 transition"
        >
          ✕ Close
        </button>
      )}
    </div>
  );
};

export default VideoTitle;
