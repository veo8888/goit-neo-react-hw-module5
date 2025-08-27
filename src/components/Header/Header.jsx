import clsx from 'clsx';
import css from './Header.module.css';

export function Header({ theme }) {
  return (
    <header
      className={clsx(css.header, theme === 'dark' ? css.dark : css.light)}
    >
      <nav className={css.nav}>
        <p>
          <a className={css.title} href="#">
            HOMEWORK-05
          </a>
        </p>
      </nav>
    </header>
  );
}
