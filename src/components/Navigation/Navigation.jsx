import { NavLink } from 'react-router-dom';

import logo from '../../assets/logo.svg';
import css from './Navigation.module.css';

const buildLinkClass = ({ isActive }) => [css.link, isActive ? css.active : ''].join(' ');

const Navigation = () => {
  return (
    <header className={css.header}>
      <div className={css.inner}>
        <NavLink to="/" className={css.logo}>
          <img src={logo} alt="TravelTrucks" className={css.logoImg} />
        </NavLink>
        <nav className={css.nav}>
          <NavLink to="/" end className={buildLinkClass}>
            Home
          </NavLink>
          <NavLink to="/catalog" className={buildLinkClass}>
            Catalog
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
