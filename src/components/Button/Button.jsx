import { Link } from 'react-router-dom';

import css from './Button.module.css';

const Button = ({
  as = 'button',
  to,
  type = 'button',
  variant = 'primary',
  width = '100%',
  icon: Icon,
  children,
  ...props
}) => {
  const className = [css.btn, css[variant]].filter(Boolean).join(' ');
  const style = { width };

  if (as === 'link') {
    return (
      <Link to={to} className={className} style={style} {...props}>
        {Icon && <Icon className={css.icon} />}
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} style={style} {...props}>
      {Icon && <Icon className={css.icon} />}
      {children}
    </button>
  );
};

export default Button;
