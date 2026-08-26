import React, { createContext, useState, useContext } from "react";
const TMDB_READ_TOKEN =
  import.meta.env?.VITE_TMDB_READ_TOKEN ||
  process.env.REACT_APP_TMDB_READ_TOKEN;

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
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchQuery)}`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${TMDB_READ_TOKEN}`,
          },
        },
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

  const selectMovie = async (movie) => {
    if (!movie) {
      setSelectedMovie(null);
      return;
    }

    try {
      const response = await fetch(
        `https://themoviedb.org{movie.id}?api_key=${TMDB_API_KEY}`,
        {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${TMDB_READ_TOKEN}`,
          },
        }
      );
      
      if (!response.ok) {
        throw new Error("Impossible de récupérer les détails du film.");
      }

      const detailedMovie = await response.json();
      setSelectedMovie(detailedMovie); 
    } catch (err) {
      console.error("Erreur API corrigée : ", err);
      // Mode secours : On utilise l'objet simplifié de la liste si la requête échoue
      setSelectedMovie(movie);
    }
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