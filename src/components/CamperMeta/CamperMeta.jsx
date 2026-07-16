import Icon from '../Icon/Icon.jsx';
import css from './CamperMeta.module.css';

const CamperMeta = ({ rating, reviewCount, location }) => (
  <div className={css.meta}>
    <span className={css.metaItem}>
      <Icon id="icon-star" className={css.star} />
      {rating}({reviewCount} Reviews)
    </span>
    <span className={css.metaItem}>
      <Icon id="icon-location" className={css.icon} />
      {location}
    </span>
  </div>
);

export default CamperMeta;
