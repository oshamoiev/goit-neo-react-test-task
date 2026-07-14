import { useSelector } from 'react-redux';

import { selectSearchedPaginatedCampers } from '../../store/camperSlice';
import ProductListItem from './ProductListItem/ProductListItem.jsx';

const ProductList = () => {
  const campers = useSelector(selectSearchedPaginatedCampers);

  return (
    <div>
      { campers.length > 0 ? <ul>{campers.map((camper) => <ProductListItem key={camper.id} camper={camper} />)}</ul> : <p>No campers available</p>}
    </div>
  );
};

export default ProductList;
