import { GiCaravan } from 'react-icons/gi';
import { IoMdStar } from 'react-icons/io';
import { IoLocationOutline } from 'react-icons/io5';
import { MdOutlineLocalGasStation } from 'react-icons/md';
import { TbAutomaticGearbox } from 'react-icons/tb';

import Badge from '../../../components/Badge/Badge.jsx';
import Button from '../../../components/Button/Button.jsx';
import css from './ProductListItem.module.css';

const formLabels = {
  alcove: 'Alcove',
  panelTruck: 'Panel Van',
  fullyIntegrated: 'Integrated',
  semiIntegrated: 'Semi Integrated',
};

const ProductListItem = ({ camper }) => {
  const {
    id,
    name,
    price,
    rating,
    location,
    description,
    engine,
    transmission,
    form,
    reviews,
    gallery,
  } = camper;

  const imageUrl = gallery?.[0]?.thumb;
  const reviewCount = reviews?.length ?? 0;

  return (
    <li className={css.card}>
      <div className={css.content}>
        <div className={css.pic}>{imageUrl && <img src={imageUrl} alt={name} />}</div>
        <div className={css.info}>
          <div className={css.textContainer}>
            <div className={css.titleRow}>
              <h2 className={css.name}>{name}</h2>
              <span className={css.price}>€{price}</span>
            </div>
            <div className={css.details}>
              <span className={css.detailItem}>
                <IoMdStar className={css.star} />
                {rating}({reviewCount} Reviews)
              </span>
              <span className={css.detailItem}>
                <IoLocationOutline className={css.icon} />
                {location.split(',').reverse().join(', ')}
              </span>
            </div>
          </div>

          <p className={css.description}>{description}</p>

          <div className={css.badges}>
            <Badge icon={MdOutlineLocalGasStation} label={engine} />
            <Badge icon={TbAutomaticGearbox} label={transmission} />
            {form && (
              <Badge
                icon={GiCaravan}
                label={formLabels[form] ?? form}
              />
            )}
          </div>

          <Button as="link" to={`/catalog/${id}`} width="173px">
            Show more
          </Button>
        </div>
      </div>
    </li>
  );
};

export default ProductListItem;
