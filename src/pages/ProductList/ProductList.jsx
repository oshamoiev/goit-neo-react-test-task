import { useDispatch, useSelector } from 'react-redux';

import Button from '../../components/Button/Button.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import NoCampers from '../../components/NoCampers/NoCampers.jsx';
import {
  selectHasMore,
  selectIsLoading,
  selectNotFound,
  selectSearchedPaginatedCampers,
  showMore,
} from '../../store/camperSlice';
import css from './ProductList.module.css';
import ProductListItem from './ProductListItem/ProductListItem.jsx';

const ProductList = () => {
  const dispatch = useDispatch();
  const campers = useSelector(selectSearchedPaginatedCampers);
  const isLoading = useSelector(selectIsLoading);
  const notFound = useSelector(selectNotFound);
  const hasMore = useSelector(selectHasMore);

  if (notFound && !isLoading) {
    return <NoCampers />;
  }

  return (
    <>
      {isLoading && <Loader />}
      <ul className={css.list}>
        {campers.map((camper) => (
          <ProductListItem key={camper.id} camper={camper} />
        ))}
      </ul>
      {hasMore && (
        <div className={css.loadMore}>
          <Button
            type="button"
            variant="secondary"
            width="145px"
            onClick={() => dispatch(showMore())}
          >
            Load more
          </Button>
        </div>
      )}
    </>
  );
};

export default ProductList;
