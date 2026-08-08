import React from 'react';
import { useMovieContext } from './MovieContext';

export const MoviePreview = () => {
  const { selectedMovie } = useMovieContext();

  if (!selectedMovie) {
    return <div className="movie-preview"><p>Select a movie to view details.</p></div>;
  }

  const backdropPath = selectedMovie.backdrop_path
    ? `https://image.tmdb.org/t/p/w500${selectedMovie.backdrop_path}`
    : null;

  return (
    <div className="movie-preview">
      <h2>{selectedMovie.title}</h2>
      {backdropPath && <img src={backdropPath} alt={selectedMovie.title} />}
      <p><strong>Overview:</strong> {selectedMovie.overview || "No description available."}</p>
      <p><strong>Rating:</strong> ⭐ {selectedMovie.vote_average} / 10</p>
      <p><strong>Release Date:</strong> {selectedMovie.release_date}</p>
    </div>
  );
};