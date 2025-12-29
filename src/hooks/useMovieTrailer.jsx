import { useEffect } from "react";
import { API_OPTIONS } from "../../utils/constants";
import { useDispatch } from "react-redux";
import { addTrailerVideo } from "../../utils/movieSlice";

const useMovieTrailer = (id, mediaType) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!id || !mediaType) return;

    const getMovieVideos = async () => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${id}/videos?language=en-US`,
          API_OPTIONS
        );

        const data = await response.json();
        if (!data?.results?.length) return;

        const trailer =
          data.results.find((v) => v.type === "Trailer") ||
          data.results[0];

        dispatch(addTrailerVideo({ id, mediaType, trailer }));
      } catch (error) {
        console.error("Error fetching trailer:", error);
      }
    };

    getMovieVideos();
  }, [id, mediaType, dispatch]);
};

export default useMovieTrailer;
