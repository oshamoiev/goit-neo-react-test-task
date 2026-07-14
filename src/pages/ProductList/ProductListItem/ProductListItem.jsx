import { Link } from 'react-router-dom';

const ProductListItem = ({ camper }) => {
  return <Link to={`/catalog/${camper.id}`}>{camper.name}</Link>;
};

export default ProductListItem;
