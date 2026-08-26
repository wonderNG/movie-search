import React from "react";
import { useMovieContext } from "./MovieContext";
import styles from "./movieCard.module.scss";

export const MovieCard = ({ movie }) => {
  const { selectMovie } = useMovieContext();

  const posterPath = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : `https://placehold.co/154x231?text=Poster+of+${encodeURIComponent(movie.title)}`;

  return (
    <div className={styles.movieCard} onClick={() => selectMovie(movie)}>
      <img src={posterPath} alt={movie.title} />
      <div className={styles.content}>
        <span>{movie.title}</span>
        <p>{movie.release_date || "N/A"}</p>
      </div>
    </div>
  );
};
