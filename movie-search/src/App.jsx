import { useState } from "react";
import tmdbLogo from "./assets/tmdblogo.svg";
import wonderLogo from "./assets/wonder_logotype.svg";
import "./styles/global.scss";

import {
  MovieProvider,
  SearchBar,
  ResultList,
  MovieCard,
  MoviePreview,
} from "./components";

function App() {
  return (
    <MovieProvider>
      <div className="app-container">
        <div className="hero">
          <div className="container">
            <h2>Movie Search App.</h2>
            <h3>
              Explore movies, TV shows and more from
              <span className="tmdb-gradient">TMDB.</span>
            </h3>
            <SearchBar />
          </div>
        </div>
        <div className="content-layout">
          <ResultList />
          <MoviePreview />
        </div>
        <footer>
          <div className="container">
            <div>
              <p>Developped by</p>
              <a href="https://github.com/wonderNG" target="blank">
                <img src={wonderLogo} alt="wonder ng logo" />
              </a>
            </div>
            <div>
              <p>API Provider</p>
              <a href="https://developer.themoviedb.org/docs/getting-started" target="blank">
                <img src={tmdbLogo} alt="tmdb logo" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MovieProvider>
  );
}

export default App;
