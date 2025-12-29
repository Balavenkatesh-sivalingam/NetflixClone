# 🎬 Netflix Clone

A Netflix-inspired movie streaming UI built using **React**, **Tailwind CSS**, **Firebase**, **Vite**, and **TMDB API**.  
This project focuses on modern frontend practices, clean UI, reusable components, and real-world API integration.

---

## 🚀 Live Demo
👉 (Add your deployed Firebase / Vercel / Netlify link here)

---

## 🛠 Tech Stack

- **Frontend:** React.js (Hooks)
- **Styling:** Tailwind CSS
- **Bundler:** Vite
- **Authentication:** Firebase Auth
- **Database / Hosting:** Firebase
- **API:** TMDB (The Movie Database)
- **State Management:** React Hooks / Context (if used)

---

## ✨ Features

### 🔍 Browse Page
- Responsive **Netflix-style UI**
- Header with user profile & sign out
- Main featured movie
- Trailer plays in the background
- Movie title & description overlay

### 🎥 Movie Lists
- Now Playing
- Popular
- Top Rated
- Upcoming
- Horizontal scrollable movie rows

### 🤖 Netflix GPT (Optional Feature)
- Search bar for movie discovery
- AI-powered movie suggestions (if implemented)

### 🔐 Authentication
- Login / Signup using Firebase
- Protected routes
- Persistent user session

---

## 📂 Project Structure

src/
├── components/
│ ├── Header.jsx
│ ├── Browse.jsx
│ ├── MainContainer.jsx
│ ├── SecondaryContainer.jsx
│ ├── MovieCard.jsx
│ ├── MovieList.jsx
│ ├── VideoBackground.jsx
│ ├── VideoTitle.jsx
│ ├── SearchBar.jsx
│ └── SearchPage.jsx
│
├── hooks/
│ ├── useNowPlayingMovies.js
│ ├── usePopularMovies.js
│ ├── useTopRated.js
│ ├── useUpcomingMovies.js
│ ├── useMovieTrailer.js
│ └── useAiringToday.js
│
├── utils/
│ ├── constants.js
│ └── firebase.js
│
├── App.jsx
├── main.jsx
└── index.css