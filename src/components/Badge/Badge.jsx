import Icon from '../Icon/Icon.jsx';
import css from './Badge.module.css';

const Badge = ({ icon, label }) => (
  <span className={css.badge}>
    {icon && <Icon id={icon} size={20} />}
    {label}
  </span>
);

export default Badge;
