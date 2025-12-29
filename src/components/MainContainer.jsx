import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const topRatedMovies = useSelector(
    (store) => store.movies?.topRated
  );
  const topRatedTV = useSelector(
    (store) => store.tv?.popularMovies
  );

  const [mainMovie, setMainMovie] = useState(null);

  useEffect(() => {
    const combinedList = [
      ...(topRatedMovies || []),
      ...(topRatedTV || []),
    ];

    if (combinedList.length === 0) return;

    const randomIndex = Math.floor(
      Math.random() * combinedList.length
    );

    setMainMovie(combinedList[randomIndex]);
  }, [ topRatedMovies, topRatedTV]);

  if (!mainMovie) return null;

  return (
    <div
      style={{
        opacity: mainMovie ? 1 : 0,
        transition: "opacity 600ms ease-in-out",
      }}
    >
      <VideoTitle movie={mainMovie} />
    </div>
  );
};

export default MainContainer;
