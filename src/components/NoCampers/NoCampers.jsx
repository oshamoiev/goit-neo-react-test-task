import { useDispatch } from 'react-redux';

import notFoundImage from '../../assets/not_found_image.jpg';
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
        <img src={notFoundImage} alt="No campers found" className={css.image} />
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
