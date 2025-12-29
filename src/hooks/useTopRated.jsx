import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/constants";
import { addtopRated } from "../../utils/movieSlice";
import React, { useEffect } from "react";

const useTopRated = () => {
  const dispatch = useDispatch();

  const getTopRated = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/tv/top_rated?page=1",
      API_OPTIONS
    );

    const json = await data.json();
    dispatch(addtopRated(json.results));
  };

  useEffect(() => {
    getTopRated();
  }, []);
};

export default useTopRated;
