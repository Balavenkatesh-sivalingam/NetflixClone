import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({
  movieId,
  mediaType,
  autoPlay = true,
  mute = false,
  controls = 1,
  className = "",
}) => {
  useMovieTrailer(movieId, mediaType);

  const trailer = useSelector(
    (store) => store.movies.trailers[`${mediaType}_${movieId}`]
  );

  if (!trailer) return null;

  return (
    <iframe
      className={`absolute inset-0 w-full h-full ${className}`}
      src={`https://www.youtube.com/embed/${trailer.key}?autoplay=${
        autoPlay ? 1 : 0
      }&mute=${mute ? 1 : 0}&controls=${controls}`}
      title={trailer.name}
      allow="autoplay; fullscreen"
      allowFullScreen
    />
  );
};

export default VideoBackground;
