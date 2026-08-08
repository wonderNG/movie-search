import React, { createContext, useState, useContext } from 'react';

const MovieContext = createContext();

// tmdb API Key Placeholder
const TMDB_API_KEY = "e547e17d4e91f3e62a571655cd1ccaff";

export const MovieProvider = ({ children }) => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMovies = async (searchQuery) => {
    setQuery(searchQuery);
    if (!searchQuery.trim()) {
      setMovies([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(searchQuery)}`
      );
      const data = await response.json();
      if (data.results) {
        setMovies(data.results);
      } else {
        setMovies([]);
      }
    } catch (err) {
      setError("Failed to fetch movies.");
    } finally {
      setLoading(false);
    }
  };

  const selectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <MovieContext.Provider
      value={{
        query,
        movies,
        selectedMovie,
        loading,
        error,
        searchMovies,
        selectMovie,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

// Custom Hook to use the MovieContext
export const useMovieContext = () => useContext(MovieContext);