import Icon from '../Icon/Icon.jsx';
import css from './Reviews.module.css';

const StarRating = ({ rating }) => (
  <div className={css.stars}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Icon key={n} id="icon-star" className={n <= rating ? css.starFilled : css.starEmpty} />
    ))}
  </div>
);

const Reviews = ({ reviews }) => {
  if (!reviews || reviews.length === 0) return null;

  return (
    <div className={css.list}>
      {reviews.map((r, i) => (
        <div key={i} className={css.card}>
          <div className={css.person}>
            <div className={css.avatar}>{r.reviewer_name.charAt(0)}</div>
            <div className={css.personInfo}>
              <span className={css.name}>{r.reviewer_name}</span>
              <StarRating rating={r.reviewer_rating} />
            </div>
          </div>
          <p className={css.comment}>{r.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
