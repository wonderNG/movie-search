import React from 'react';
import styles from "./resultList.module.scss";
import { useMovieContext } from './MovieContext';
import { MovieCard } from './MovieCard';

export const ResultList = () => {
  const { query, movies, loading, error } = useMovieContext();

  if (loading) return <p>Loading results...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles.resultList}>
      {
        movies.length > 0 ? (
        movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
      ) : (
        query.trim()!==""
        &&
        <p>No movies found. Try searching for something!</p>
      )
      }
    </div>
  );
};