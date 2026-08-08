import React from 'react';
import { useMovieContext } from './MovieContext';

export const SearchBar = () => {
  const { query, searchMovies } = useMovieContext();

  const handleChange = (e) => {
    searchMovies(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for a movie..."
        value={query}
        onChange={handleChange}
      />
    </div>
  );
};