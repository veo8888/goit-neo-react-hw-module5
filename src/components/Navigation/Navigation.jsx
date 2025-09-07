import { NavLink, Link, useMatch } from 'react-router-dom';
import { useGoBack } from '../../context/useGoBack.js';
import css from './Navigation.module.css';

export default function Navigation() {
  const match = useMatch('/movies/:movieId/*');
  const { backLink } = useGoBack();

  return (
    <nav className={css.flex}>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? `${css.link} ${css.active}` : css.link
        }
      >
        Home
      </NavLink>

      {match && (
        <Link className={css.link} to={backLink}>
          ← Go back
        </Link>
      )}

      <NavLink
        to="/movies"
        className={({ isActive }) =>
          isActive ? `${css.link} ${css.active}` : css.link
        }
      >
        Movies
      </NavLink>
    </nav>
  );
}
