import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { getCampers } from '../../store/camperOps.js';
import ProductList from '../ProductList/ProductList.jsx';

const CatalogPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCampers());
  }, [dispatch]);

  return (
    <div>
      <ProductList />
      CatalogPage
    </div>
  );
};

export default CatalogPage;
