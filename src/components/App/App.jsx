import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import NotFoundPage from '../../pages/NotFoundPage/NotFoundPage.jsx';
import MainLayout from '../MainLayout/MainLayout.jsx';

const HomePage = lazy(() => import('../../pages/HomePage/HomePage.jsx'));
const CatalogPage = lazy(() => import('../../pages/CatalogPage/CatalogPage.jsx'));
const ProductDetailsPage = lazy(
  () => import('../../pages/ProductDetailsPage/ProductDetailsPage.jsx'),
);

const App = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:id" element={<ProductDetailsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
