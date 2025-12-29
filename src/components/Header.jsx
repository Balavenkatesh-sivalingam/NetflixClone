import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import { signOut } from "firebase/auth";
import { auth } from "../../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { addUser, removeUser } from "../../utils/userSlice";
import { LOGO, User_Icon } from "../../utils/constants";
import { addMovieResults, toggleSearchView } from "../../utils/searchSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const showSearch = useSelector((store) => store.search.showSearch);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user;
        dispatch(addUser({ uid, email, displayName }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = () => {
    signOut(auth).catch((error) => {});
  };

  const handleSearch = () => {
    if (showSearch) {
      navigate("/browse");
      dispatch(addMovieResults(null));
    }
    dispatch(toggleSearchView());
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-screen bg-gradient-to-b from-black px-4 sm:px-8 py-2 flex justify-between items-center">
      {/* Logo */}
      <img
        className="w-32 sm:w-48 md:w-60 rounded-xl cursor-pointer"
        src={LOGO}
        alt="logo"
        onClick={() => navigate("/browse")}
      />

      {/* User Controls */}
      {user && (
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 md:gap-6">
          <button
            className="py-2 px-4 sm:px-6 bg-white text-black rounded-lg font-semibold hover:opacity-80 transition w-full cursor-pointer sm:w-auto"
            onClick={handleSearch}
          >
            {showSearch ? "Home" : "🔎 Search"}
          </button>

          <img
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover"
            src={User_Icon}
            alt="userIcon"
          />

          <button
            onClick={handleSignOut}
            className="text-white font-semibold text-sm sm:text-base md:text-lg hover:underline cursor-pointer w-full sm:w-auto text-center"
          >
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
