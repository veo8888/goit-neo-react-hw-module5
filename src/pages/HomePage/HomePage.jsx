import { useEffect, useState } from 'react';
import { getTrendingMovies } from '../../api/tmdbApi.js';
import Loader from '../../components/Loader/Loader.jsx';
import MovieList from '../../components/MovieList/MovieList.jsx';
import css from './HomePage.module.css';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await getTrendingMovies();
        setMovies(data);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  return (
    <main className={css.main}>
      <h1 className={css.title}>Trending today</h1>
      {loading && <Loader />}
      {error && <p>{error}</p>}
      {!loading && !error && movies.length === 0 && (
        <p className={css.err}>Error loading trending movies !!!</p>
      )}
      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}
