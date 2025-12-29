import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../../utils/constants";
import { addAiringToday } from "../../utils/movieSlice";
import React, { useEffect } from "react";

const useAiringToday = () => {
  const dispatch = useDispatch();

  const getAiringToday = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/tv/airing_today?page=1",
      API_OPTIONS
    );

    const json = await data.json();
    const movies = json.results
  
    dispatch(addAiringToday(movies));
    
  };

  useEffect(() => {
    getAiringToday();
  }, []);
};

export default useAiringToday;

 