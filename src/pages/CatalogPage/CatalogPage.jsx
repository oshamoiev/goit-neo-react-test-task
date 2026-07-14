import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import FilterForm from '../../components/FilterForm/FilterForm.jsx';
import { getCampers } from '../../store/camperOps.js';
import { selectHasMore, showMore } from '../../store/camperSlice.js';
import ProductList from '../ProductList/ProductList.jsx';

const CatalogPage = () => {
  const dispatch = useDispatch();
  const hasMore = useSelector(selectHasMore);

  useEffect(() => {
    dispatch(getCampers());
  }, [dispatch]);

  return (
    <div>
      <FilterForm />
      <ProductList />
      {hasMore && (
        <button type="button" onClick={() => dispatch(showMore())}>Load more</button>
      )}
    </div>
  );
};

export default CatalogPage;
