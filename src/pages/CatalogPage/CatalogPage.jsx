import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import FilterForm from '../../components/FilterForm/FilterForm.jsx';
import { getCampers } from '../../store/camperOps.js';
import ProductList from '../ProductList/ProductList.jsx';

const CatalogPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCampers());
  }, [dispatch]);

  return (
    <div>
      <FilterForm />
      <ProductList />
    </div>
  );
};

export default CatalogPage;
