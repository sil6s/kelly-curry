import { SectionEyebrow } from './Atoms';
import BookingNotice from './BookingNotice';
import Modal from './Modal';
import styles from '../styles/Website.module.css';

type ConsultationModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function ConsultationModal({
  isOpen,
  onClose,
}: ConsultationModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} titleId="consultation-title">
      <SectionEyebrow>Request an Appointment</SectionEyebrow>
      <h2 className={styles['kbc-modal-title']} id="consultation-title">
        You’re heading to Kelly’s booking page
      </h2>
      <BookingNotice onLeave={onClose} />
    </Modal>
  );
}
