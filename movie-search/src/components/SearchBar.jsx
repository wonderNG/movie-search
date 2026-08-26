import React from "react";
import styles from "./searchbar.module.scss";
import { useMovieContext } from "./MovieContext";
import { Delete, Search } from "lucide-react";

export const SearchBar = () => {
  const { query, searchMovies } = useMovieContext();

  const handleChange = (e) => {
    searchMovies(e.target.value);
  };

  return (
    <div className={styles.searchBar}>
      <input
        type="search"
        placeholder="Search for a movie..."
        value={query}
        onChange={handleChange}
      />
      {query.trim() !== "" && (
        <button
          type="button"
          onClick={() => searchMovies("")}
          aria-label="Clear search"
        >
          <Delete />
        </button>
      )}
      <Search className={styles.icon} />
    </div>
  );
};
