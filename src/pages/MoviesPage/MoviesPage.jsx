import { useEffect, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useSearchParams } from 'react-router-dom';
import { searchMovies } from '../../api/tmdbApi.js';
import Loader from '../../components/Loader/Loader.jsx';
import MovieList from '../../components/MovieList/MovieList.jsx';
import css from './MoviesPage.module.css';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('query') ?? '';

  useEffect(() => {
    if (!query) return;

    const fetchMovies = async () => {
      try {
        setLoading(true);
        const data = await searchMovies(query);
        setMovies(data);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [query]);

  useEffect(() => {
    if (movies.length > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [movies]);

  const handleSubmit = e => {
    e.preventDefault();
    const value = e.target.elements.search.value.trim();
    if (value) {
      setSearchParams({ query: value });
      setHasSearched(true);
    }
  };

  return (
    <main className={css.main}>
      <div className={css.subHeader}>
        <h1 className={css.title}>Search Movies</h1>
        <form className={css.form} onSubmit={handleSubmit}>
          <input
            className={css.input}
            type="text"
            name="search"
            placeholder="Enter movie name"
            defaultValue={query}
          />
          <button className={css.btn} type="submit" aria-label="Search">
            <FiSearch className={css.icon} />
          </button>
        </form>
        <hr />
      </div>

      {loading && <Loader />}
      {error && <p>{error}</p>}
      {hasSearched && !loading && movies.length === 0 && (
        <p className={css.err}>Error movie search !!!</p>
      )}
      {movies.length > 0 && <MovieList movies={movies} />}
    </main>
  );
}
