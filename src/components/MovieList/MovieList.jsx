import { Link, useLocation } from 'react-router-dom';
import { useGoBack } from '../../context/useGoBack.js';
import css from './MovieList.module.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export default function MovieList({ movies }) {
  const location = useLocation();
  const { setBackLink } = useGoBack();

  return (
    <ul className={css.grid}>
      {movies.map(({ id, title, poster_path }) => (
        <li key={id}>
          <Link
            className={css.link}
            to={`/movies/${id}`}
            onClick={() => setBackLink(location.pathname + location.search)}
            state={{ from: location }}
          >
            {poster_path ? (
              <img
                src={`${IMAGE_BASE_URL}${poster_path}`}
                alt={title}
                width="200"
              />
            ) : (
              <p className={css.linkErr}>No Image</p>
            )}
            <h2>{title}</h2>
          </Link>
          <hr />
        </li>
      ))}
    </ul>
  );
}
