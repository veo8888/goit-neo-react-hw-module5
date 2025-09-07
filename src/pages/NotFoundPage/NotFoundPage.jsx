import { Link } from 'react-router-dom';
import css from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={css.flex}>
      <h1 className={css.err}>404 - Page not found</h1>
      <p>
        <Link to="/" className={css.link}>
          Go Home
        </Link>
      </p>
    </div>
  );
}
