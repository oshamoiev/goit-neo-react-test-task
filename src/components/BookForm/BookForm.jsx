import { useState } from 'react';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';

import Button from '../Button/Button.jsx';
import Icon from '../Icon/Icon.jsx';
import css from './BookForm.module.css';

const validate = ({ name, email }) => {
  const errors = {};
  if (!name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
    errors.name = 'Name may contain letters and spaces only';
  }
  if (!email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Invalid email address';
  }
  return errors;
};

const BookForm = () => {
  const [fields, setFields] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setFields({ name: '', email: '' });
    setErrors({});
  };

  return (
    <form className={css.form} onSubmit={handleSubmit} noValidate>
      <div className={css.heading}>
        <h3 className={css.title}>Book your campervan now</h3>
        <p className={css.subtitle}>Stay connected! We are always ready to help you.</p>
      </div>

      {submitted ? (
        <div className={css.success}>
          <IoCheckmarkCircleOutline className={css.successIcon} />
          Your booking request has been sent successfully!
        </div>
      ) : (
        <>
          <div className={css.fields}>
            <div className={css.fieldWrap}>
              <div className={css.inputWrap}>
                {errors.name && <span className={css.floatingLabel}>Name*</span>}
                <input
                  className={[css.input, errors.name ? css.inputError : ''].join(' ')}
                  type="text"
                  name="name"
                  value={fields.name}
                  onChange={handleChange}
                  placeholder="Name*"
                />
                {errors.name && <Icon id="icon-exclamation" size={20} className={css.alertIcon} />}
              </div>
              {errors.name && <span className={css.errorMsg}>{errors.name}</span>}
            </div>
            <div className={css.fieldWrap}>
              <div className={css.inputWrap}>
                {errors.email && <span className={css.floatingLabel}>Email*</span>}
                <input
                  className={[css.input, errors.email ? css.inputError : ''].join(' ')}
                  type="email"
                  name="email"
                  value={fields.email}
                  onChange={handleChange}
                  placeholder="Email*"
                />
                {errors.email && <Icon id="icon-exclamation" size={20} className={css.alertIcon} />}
              </div>
              {errors.email && <span className={css.errorMsg}>{errors.email}</span>}
            </div>
          </div>

          <Button type="submit" width="100%">
            Send
          </Button>
        </>
      )}
    </form>
  );
};

export default BookForm;
