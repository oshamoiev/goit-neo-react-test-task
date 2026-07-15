import heroBg from '../../assets/hero_image.jpg';
import Button from '../Button/Button.jsx';
import css from './Hero.module.css';

const Hero = () => {
  return (
    <section className={css.hero}>
      <div className={css.bg} style={{ backgroundImage: `url(${heroBg})` }} />
      <div className={css.overlay} />
      <div className={css.content}>
        <div className={css.title}>
          <h1 className={css.h1}>Campers of your dreams</h1>
          <p className={css.subtitle}>You can find everything you want in our catalog</p>
        </div>
        <Button as="link" to="/catalog" width="173px">
          View Now
        </Button>
      </div>
    </section>
  );
};

export default Hero;
