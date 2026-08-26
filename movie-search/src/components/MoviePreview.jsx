import { useEffect } from 'react';
import { useMovieContext } from './MovieContext';
import { X } from 'lucide-react'; // Icône de fermeture épurée
import styles from './moviePreview.module.scss';

export const MoviePreview = () => {
  const { selectedMovie, selectMovie } = useMovieContext();

  const handleClose = () => {
    selectMovie(null);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') handleClose();
    };

    if (selectedMovie) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMovie]);

  if (!selectedMovie) return null;

  const backdropPath = selectedMovie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${selectedMovie.backdrop_path}`
    : `https://placehold.co/154x231?text=No+Landscape+image+for+${encodeURIComponent(selectMovie.title)}`;

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        <button className={styles.closeButton} onClick={handleClose} aria-label="Fermer">
          <X size={22} />
        </button>

        {backdropPath && (
          <div className={styles.imageWrapper}>
            <img src={backdropPath} alt={selectedMovie.title} />
            <div className={styles.gradientOverlay} />
          </div>
        )}

        <div className={styles.bodyContent}>
          <h2>{selectedMovie.title}</h2>
          
          <div className={styles.metaRow}>
            {selectedMovie.release_date && (
              <span className={styles.year}>{selectedMovie.release_date.substring(0, 4)}</span>
            )}
            <span className={styles.rating}>⭐ {selectedMovie.vote_average?.toFixed(1)} / 10</span>
          </div>

          <p className={styles.overview}>
            {selectedMovie.overview || "No description available."}
          </p>
        </div>

      </div>
    </div>
  );
};
