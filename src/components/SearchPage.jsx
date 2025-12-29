import React from "react";
import SearchBar from "./SearchBar";
import { BG_IMAGE } from "../../utils/constants";

const SearchPage = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div className="fixed inset-0 -z-10">
        <img
          className="w-screen h-screen object-cover"
          src={BG_IMAGE}
          alt="Background"
        />
      </div>

      <SearchBar />
    </div>
  );
};

export default SearchPage;
