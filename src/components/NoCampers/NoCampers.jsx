import { useDispatch } from 'react-redux';

import { getCampers } from '../../store/camperOps';
import { clearFilters } from '../../store/searchSlice';
import Button from '../Button/Button';
import css from './NoCampers.module.css';

const NoCampers = () => {
  const dispatch = useDispatch();

  const handleClearFilters = () => {
    dispatch(clearFilters());
    dispatch(getCampers({}));
  };

  return (
    <div className={css.wrapper}>
      <div className={css.illustration}>
        <svg
          width="200"
          height="160"
          viewBox="0 0 200 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="100" cy="148" rx="80" ry="8" fill="#dadde1" />
          <path
            d="M30 120 Q50 60 80 80 Q90 50 110 55 Q130 30 160 70 Q185 75 170 120 Z"
            fill="#f7f7f7"
            stroke="#dadde1"
            strokeWidth="2"
          />
          <path d="M55 90 Q65 60 80 70" stroke="#829b91" strokeWidth="2" strokeLinecap="round" />
          <rect
            x="40"
            y="80"
            width="110"
            height="45"
            rx="8"
            fill="#f7f7f7"
            stroke="#829b91"
            strokeWidth="2"
          />
          <rect x="50" y="88" width="30" height="20" rx="4" fill="#dadde1" />
          <rect x="88" y="88" width="30" height="20" rx="4" fill="#dadde1" />
          <circle cx="60" cy="128" r="9" fill="#829b91" />
          <circle cx="60" cy="128" r="4" fill="#f7f7f7" />
          <circle cx="120" cy="128" r="9" fill="#829b91" />
          <circle cx="120" cy="128" r="4" fill="#f7f7f7" />
          <rect x="130" y="88" width="15" height="37" rx="4" fill="#829b91" />
          <circle cx="160" cy="118" r="22" fill="#829b91" />
          <circle cx="160" cy="118" r="15" fill="#f7f7f7" stroke="#829b91" strokeWidth="2" />
          <path
            d="M154 118 h6 v-6"
            stroke="#829b91"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className={css.title}>No campers found</h2>
      <p className={css.subtitle}>
        We couldn&apos;t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>
      <div className={css.actions}>
        <Button variant="secondary" width="192px" onClick={handleClearFilters}>
          Clear filters
        </Button>
        <Button variant="primary" width="192px" onClick={handleClearFilters}>
          View all campers
        </Button>
      </div>
    </div>
  );
};

export default NoCampers;
