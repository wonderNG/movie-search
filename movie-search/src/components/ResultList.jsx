import React from 'react';
import { useMovieContext } from './MovieContext';
import { MovieCard } from './MovieCard';

export const ResultList = () => {
  const { movies, loading, error } = useMovieContext();

  if (loading) return <p>Loading results...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="result-list">
      {movies.length > 0 ? (
        movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
      ) : (
        <p>No movies found. Try searching for something!</p>
      )}
    </div>
  );
};