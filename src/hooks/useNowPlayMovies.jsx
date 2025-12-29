import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { API_OPTIONS } from "../../utils/constants";
import { addNowPlayingMovies } from "../../utils/movieSlice";

const useNowPlayMovies = () => {
  const dispatch = useDispatch();

  const nowPlayingMovies = async () => {
    // 1️⃣ Fetch now playing movies
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?page=1",
      API_OPTIONS
    );
    const json = await data.json();

    const movies = json.results;

    dispatch(addNowPlayingMovies(movies));
  };

  useEffect(() => {
    nowPlayingMovies();
  }, []);
};

export default useNowPlayMovies;
