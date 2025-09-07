import { useRef, useEffect, useState } from 'react';
import { useParams, NavLink, Outlet, useLocation } from 'react-router-dom';
import { getMovieDetails } from '../../api/tmdbApi';
import Loader from '../../components/Loader/Loader.jsx';
import { useGoBack } from '../../context/useGoBack.js';
import css from './MovieDetailsPage.module.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export default function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const { setBackLink } = useGoBack();
  const [movie, setMovie] = useState(null);
  const subHeaderRef = useRef(null);

  useEffect(() => {
    getMovieDetails(movieId).then(setMovie);
    if (location.state?.from) {
      setBackLink(location.state.from.pathname + location.state.from.search);
    }
  }, [movieId, location.state, setBackLink]);

  useEffect(() => {
    if (
      location.pathname.endsWith('/cast') ||
      location.pathname.endsWith('/reviews')
    ) {
      setTimeout(() => {
        const firstBlock = document.querySelector('div');
        if (firstBlock) {
          const { height } = firstBlock.getBoundingClientRect();
          window.scrollBy({
            top: height,
            behavior: 'smooth',
          });
        } else {
          window.scrollBy({ top: 0, behavior: 'smooth' });
        }
      }, 500);
    }
  }, [location.pathname]);

  if (!movie) return <Loader />;

  const { title, overview, genres, poster_path, release_date, vote_average } =
    movie;

  return (
    <main className={css.main}>
      <h1 className={css.title}>{title}</h1>
      {poster_path && (
        <img src={`${IMAGE_BASE_URL}${poster_path}`} alt={title} width="200" />
      )}
      <p>
        Release date: <span className={css.bold}>{release_date}</span>
      </p>
      <p>
        User score:{' '}
        <span className={css.bold}>{Math.round(vote_average * 10)}%</span>
      </p>
      <p>
        Overview: <span className={css.bold}>{overview}</span>
      </p>
      <p>
        Genres:{' '}
        <span className={css.bold}>{genres.map(g => g.name).join(', ')}</span>
      </p>

      <div className={css.subHeader} ref={subHeaderRef}>
        <hr />
        <p>Additional information:</p>
        <ul className={css.flex}>
          <li>
            <NavLink
              to="cast"
              className={({ isActive }) =>
                isActive ? `${css.link} ${css.active}` : css.link
              }
            >
              Cast
            </NavLink>
          </li>
          <li>
            <NavLink
              to="reviews"
              className={({ isActive }) =>
                isActive ? `${css.link} ${css.active}` : css.link
              }
            >
              Reviews
            </NavLink>
          </li>
        </ul>
        <hr />
      </div>

      <div className={css.scrollContainer}>
        <Outlet />
      </div>
    </main>
  );
}
