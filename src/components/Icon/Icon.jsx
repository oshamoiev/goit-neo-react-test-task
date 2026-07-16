import css from './Icon.module.css';

const Icon = ({ id, className = '', size = 16 }) => (
  <svg className={[css.icon, className].filter(Boolean).join(' ')} width={size} height={size}>
    <use href={`#${id}`} />
  </svg>
);

export default Icon;
