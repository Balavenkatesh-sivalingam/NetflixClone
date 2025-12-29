import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    nowPlayingMovies: null,
    trailerVideo: null,
    popularMovies: null,
    airingToday: null,
    topRated: null,
    upcomingMovies: null,
    searchedMovies: null,
    trailers: {},
  },
  reducers: {
    addNowPlayingMovies: (state, action) => {
      state.nowPlayingMovies = action.payload;
    },
    addPopularMovies: (state, action) => {
      state.popularMovies = action.payload;
    },
    addTrailerVideo: (state, action) => {
      const { id, mediaType, trailer } = action.payload;
      state.trailers[`${mediaType}_${id}`] = trailer;
    },
    addtopRated: (state, action) => {
      state.topRated = action.payload;
    },
    addAiringToday: (state, action) => {
      state.airingToday = action.payload;
    },
    addUpcomingMovies: (state, action) => {
      state.upcomingMovies = action.payload;
    },
    addSearchedMovies: (state, action) => {
      state.searchedMovies = action.payload;
    },
  },
});

export const {
  addNowPlayingMovies,
  addTrailerVideo,
  addPopularMovies,
  addAiringToday,
  addtopRated,
  addUpcomingMovies,
  addSearchedMovies,
} = movieSlice.actions;

export default movieSlice.reducer;
