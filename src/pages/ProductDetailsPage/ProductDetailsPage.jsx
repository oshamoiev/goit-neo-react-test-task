import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';

import Badge from '../../components/Badge/Badge.jsx';
import BookForm from '../../components/BookForm/BookForm.jsx';
import CamperMeta from '../../components/CamperMeta/CamperMeta.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import Reviews from '../../components/Reviews/Reviews.jsx';
import { fetchCamper } from '../../services/camperApi';
import css from './ProductDetailsPage.module.css';

const formLabels = {
  alcove: 'Alcove',
  panelTruck: 'Panel Van',
  fullyIntegrated: 'Integrated',
  semiIntegrated: 'Semi Integrated',
};

const FEATURE_BADGES = [
  { key: 'AC', label: 'AC' },
  { key: 'bathroom', label: 'Bathroom' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'TV', label: 'TV' },
  { key: 'radio', label: 'Radio' },
  { key: 'refrigerator', label: 'Refrigerator' },
  { key: 'microwave', label: 'Microwave' },
  { key: 'gas', label: 'Gas' },
  { key: 'water', label: 'Water' },
];

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [camper, setCamper] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError(false);
        setActiveImg(0);
        const data = await fetchCamper(id);
        setCamper(data);
      } catch (err) {
        setError(true);
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    void load();
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className={css.center}>
        <p className={css.error}>Something went wrong. Please try again later.</p>
      </div>
    );
  }

  if (!camper) return null;

  const {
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
    length,
    width,
    height,
    tank,
    consumption,
  } = camper;

  const reviewCount = reviews?.length ?? 0;
  const activeBadges = FEATURE_BADGES.filter((b) => camper[b.key]);

  return (
    <div className={css.page}>
      <div className={css.topSection}>
        {gallery && gallery.length > 0 && (
          <div className={css.gallery}>
            <div className={css.mainImage}>
              <img src={gallery[activeImg]?.original} alt={name} />
            </div>
            {gallery.length > 1 && (
              <div className={css.thumbnails}>
                {gallery.map((img, i) => (
                  <div
                    key={i}
                    className={[css.thumb, i === activeImg ? css.thumbActive : ''].join(' ')}
                    onClick={() => setActiveImg(i)}
                  >
                    <img src={img.thumb} alt={`${name} ${i + 1}`} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className={css.infoContainer}>
          <div className={css.headerCard}>
            <div className={css.titleSection}>
              <h1 className={css.camperName}>{name}</h1>
              <div className={css.metaRow}>
                <span className={css.metaItem}>
                  <IoMdStar className={css.starIcon} />
                  <span className={css.reviewsUnderline}>
                    {rating}({reviewCount} Reviews)
                  </span>
                </span>
                <span className={css.metaItem}>
                  <IoLocationOutline className={css.locationIcon} />
                  {location}
                </span>
              </div>
              <p className={css.price}>€{price.toLocaleString()}</p>
            </div>
            <p className={css.description}>{description}</p>
          </div>

          <div className={css.detailsCard}>
            <h2 className={css.detailsTitle}>Vehicle details</h2>
            <div className={css.badges}>
              <Badge label={transmission} />
              <Badge label={engine} />
              {form && <Badge label={formLabels[form] ?? form} />}
              {activeBadges.map(({ key, label }) => (
                <Badge key={key} label={label} />
              ))}
            </div>

            <div className={css.divider} />

            <div className={css.specs}>
              {[
                ['Form', formLabels[form] ?? form],
                ['Length', length],
                ['Width', width],
                ['Height', height],
                ['Tank', tank],
                ['Consumption', consumption?.replace(/l\//i, 'l / ')],
              ].map(
                ([label, value]) =>
                  value && (
                    <div key={label} className={css.specRow}>
                      <span className={css.specLabel}>{label}</span>
                      <span className={css.specValue}>{value}</span>
                    </div>
                  ),
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={css.reviewsSection}>
        <h2 className={css.reviewsSectionTitle}>Reviews</h2>
        <div className={css.reviewsRow}>
          <div className={css.reviewsList}>
            <Reviews reviews={reviews} />
          </div>
          <BookForm />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
