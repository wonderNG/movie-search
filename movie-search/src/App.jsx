import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { MovieProvider,SearchBar, ResultList, MovieCard, MoviePreview } from "./components";

function App() {
  return (
    <MovieProvider>
      <div className="app-container">
        <h1>Movie Search App (Context API Demo)</h1>
        <SearchBar />
        <div className="content-layout">
          <ResultList />
          <MoviePreview />
        </div>
      </div>
    </MovieProvider>
  );
}

export default App;
