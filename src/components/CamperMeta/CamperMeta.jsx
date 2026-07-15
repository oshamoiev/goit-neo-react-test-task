import { IoMdStar } from 'react-icons/io';
import { IoLocationOutline } from 'react-icons/io5';

import css from './CamperMeta.module.css';

const CamperMeta = ({ rating, reviewCount, location }) => (
  <div className={css.meta}>
    <span className={css.metaItem}>
      <IoMdStar className={css.star} />
      {rating}({reviewCount} Reviews)
    </span>
    <span className={css.metaItem}>
      <IoLocationOutline className={css.icon} />
      {location}
    </span>
  </div>
);

export default CamperMeta;
