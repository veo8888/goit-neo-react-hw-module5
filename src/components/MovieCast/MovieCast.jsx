import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieCredits } from '../../api/tmdbApi.js';
import Loader from '../Loader/Loader.jsx';
import css from './MovieCast.module.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w200';

export default function Cast() {
  const { movieId } = useParams();
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error] = useState(null);

  useEffect(() => {
    const fetchCast = async () => {
      try {
        setLoading(true);
        const data = await getMovieCredits(movieId);
        setCast(data.cast);
      } finally {
        setLoading(false);
      }
    };
    fetchCast();
  }, [movieId]);

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
  if (cast.length === 0)
    return <p className={css.err}>No information about the actor</p>;

  return (
    <ul className={css.grid}>
      {cast.map(({ id, name, character, profile_path }) => (
        <li key={id}>
          {profile_path ? (
            <img
              src={`${IMAGE_BASE_URL}${profile_path}`}
              alt={name}
              width="100"
            />
          ) : (
            <p className={css.err}>No Photo</p>
          )}
          <h2 className={css.title}>{name}</h2>
          <p>
            Character: <span className={css.bold}>{character}</span>
          </p>
          <hr />
        </li>
      ))}
    </ul>
  );
}
