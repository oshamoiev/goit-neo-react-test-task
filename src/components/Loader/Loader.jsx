import Modal from 'react-modal';
import { ClipLoader } from 'react-spinners';

import css from './Loader.module.css';

Modal.setAppElement('#root');

const Loader = () => {
  return (
    <Modal
      isOpen
      contentLabel="Loading"
      overlayClassName={css.overlay}
      className={css.modal}
      shouldCloseOnEsc={false}
      shouldCloseOnOverlayClick={false}
      ariaHideApp={true}
    >
      <div className={css.spinnerWrapper}>
        <ClipLoader
          color="var(--color-green)"
          size={72}
          cssOverride={{ borderWidth: '6px' }}
          aria-label="Loading Spinner"
        />
      </div>
      <h2 className={css.title}>Loading tracks...</h2>
      <p className={css.subtitle}>Please wait while we fetch the best travel trucks for you</p>
    </Modal>
  );
};

export default Loader;
