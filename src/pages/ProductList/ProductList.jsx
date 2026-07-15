import { useSelector } from 'react-redux';

import Loader from '../../components/Loader/Loader.jsx';
import { selectIsLoading, selectSearchedPaginatedCampers } from '../../store/camperSlice';
import css from './ProductList.module.css';
import ProductListItem from './ProductListItem/ProductListItem.jsx';

const ProductList = () => {
  const campers = useSelector(selectSearchedPaginatedCampers);
  const isLoading = useSelector(selectIsLoading);

  if (campers.length === 0 && !isLoading) {
    return (
      <div className={css.empty}>
        <p>No campers found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <>
      {isLoading && <Loader />}
      <ul className={css.list}>
        {campers.map((camper) => (
          <ProductListItem key={camper.id} camper={camper} />
        ))}
      </ul>
    </>
  );
};

export default ProductList;
