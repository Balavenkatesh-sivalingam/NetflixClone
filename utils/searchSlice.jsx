import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    showSearch: false,
    results: null,
    detailedMovie: null,
  },
  reducers: {
    toggleSearchView: (state) => {
      state.showSearch = !state.showSearch;
    },
    addMovieResults: (state, action)=>{
      state.results = action.payload
    },
    addDetailedMovie: (state, action)=>{
      state.detailedMovie = action.payload
    },
  },
});

export const { toggleSearchView, addMovieResults, addDetailedMovie } = searchSlice.actions;

export default searchSlice.reducer;
