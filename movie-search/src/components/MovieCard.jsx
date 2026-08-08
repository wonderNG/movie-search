import React from 'react';
import { useMovieContext } from './MovieContext';

export const MovieCard = ({ movie }) => {
  const { selectMovie } = useMovieContext();

  const posterPath = movie.poster_path
    ? `https://image.tmdb.org/t/p/w200${movie.poster_path}`
    : 'https://via.placeholder.com/200x300?text=No+Poster';

  return (
    <div className="movie-card" onClick={() => selectMovie(movie)}>
      <img src={posterPath} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>Release: {movie.release_date || 'N/A'}</p>
    </div>
  );
};