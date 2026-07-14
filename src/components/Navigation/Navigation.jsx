import { NavLink } from 'react-router-dom';

import css from './Navigation.module.css';

const buildLinkClass = ({ isActive }) => css.link + ' ' + (isActive ? css.active : '');

const Navigation = () => {
  return (
    <header>
      <div>
        <NavLink to="/">CineVault</NavLink>
        <nav>
          <ul>
            <li>
              <NavLink to="/" className={buildLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" className={buildLinkClass}>
                Catalog
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
