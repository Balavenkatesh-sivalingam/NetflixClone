
import useNowPlayMovies from "../hooks/useNowPlayMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMovies from "../hooks/usePopularMovies";
import useAiringToday from "../hooks/useAiringToday";
import useTopRated from "../hooks/useTopRated";
import useUpcomingMovies from "../hooks/useUpcomingMovies";
import { useSelector } from "react-redux";
import SearchPage from "./SearchPage";
import Footer from "./Footer";

const Browse = () => {
  const showSearch = useSelector((store) => store.search.showSearch);
  useNowPlayMovies();
  usePopularMovies();
  useAiringToday();
  useTopRated();
  useUpcomingMovies();

  return (
    <div>
      {showSearch ? (
        <SearchPage />
      ) : (
        <>
          <MainContainer />
          <SecondaryContainer />
          <Footer />
        </>
      )}
    </div>
  );
};

export default Browse;
