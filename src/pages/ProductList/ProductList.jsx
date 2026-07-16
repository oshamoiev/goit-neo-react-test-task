import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

import Button from '../../components/Button/Button.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import NoCampers from '../../components/NoCampers/NoCampers.jsx';
import { loadMore } from '../../store/camperOps.js';
import {
  selectError,
  selectHasMore,
  selectIsLoading,
  selectNotFound,
  selectSearchedCampers,
} from '../../store/camperSlice';
import css from './ProductList.module.css';
import ProductListItem from './ProductListItem/ProductListItem.jsx';

const ProductList = () => {
  const dispatch = useDispatch();
  const campers = useSelector(selectSearchedCampers);
  const isLoading = useSelector(selectIsLoading);
  const notFound = useSelector(selectNotFound);
  const hasMore = useSelector(selectHasMore);
  const error = useSelector(selectError);

  useEffect(() => {
    if (error && error !== 'notFound') toast.error(error);
  }, [error]);

  if (!isLoading && (notFound || campers.length === 0)) {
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
          <Button type="button" variant="secondary" width="145px" onClick={() => dispatch(loadMore())}>
            Load more
          </Button>
        </div>
      )}
    </>
  );
};

export default ProductList;
