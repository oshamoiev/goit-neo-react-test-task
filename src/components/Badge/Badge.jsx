import css from './Badge.module.css';

const Badge = ({ icon: Icon, label }) => (
  <span className={css.badge}>
    {Icon && <Icon className={css.badgeIcon} />}
    {label}
  </span>
);

export default Badge;
