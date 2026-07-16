import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import FilterForm from '../../components/FilterForm/FilterForm.jsx';
import { resetAndFetch } from '../../store/camperOps.js';
import ProductList from '../ProductList/ProductList.jsx';
import css from './CatalogPage.module.css';

const CatalogPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(resetAndFetch());
  }, [dispatch]);

  return (
    <div className={css.page}>
      <div className={css.layout}>
        <FilterForm />
        <div className={css.main}>
          <ProductList />
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
