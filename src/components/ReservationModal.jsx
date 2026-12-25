import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const TIME_SLOTS = ['6:00 PM', '6:45 PM', '7:30 PM', '8:15 PM', '9:00 PM', '9:45 PM'];

function getDefaultDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function ReservationModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('7:30 PM');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    window.setTimeout(() => setSubmitted(false), 350);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleClose}
        >
          <motion.div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reserve-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close reservation dialog"
              onClick={handleClose}
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <div className="section-eyebrow" style={{ marginBottom: '0.6rem' }}>
                    <span>Private Dining</span>
                  </div>
                  <h2 id="reserve-modal-title" className="modal-title">
                    Reserve Your Table
                  </h2>
                  <p className="modal-subtitle">
                    An intimate evening awaits at 428 Mercer Street.
                  </p>

                  <div className="form-grid">
                    <label className="form-field">
                      <span className="form-label">Guest Name</span>
                      <input
                        className="form-input"
                        type="text"
                        required
                        placeholder="Elena Vance"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span className="form-label">Email</span>
                      <input
                        className="form-input"
                        type="email"
                        required
                        placeholder="elena@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span className="form-label">Date</span>
                      <input
                        className="form-input"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span className="form-label">Party Size</span>
                      <select
                        className="form-input"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>3 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                        <option>8+ Private Room</option>
                      </select>
                    </label>

                    <div className="form-field full">
                      <span className="form-label">Preferred Seating</span>
                      <div className="time-slots">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`time-pill ${time === slot ? 'active' : ''}`}
                            onClick={() => setTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '1.8rem' }}
                  >
                    Confirm Reservation
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="confirm"
                  className="reservation-confirm"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="confirm-icon">
                    <Check size={26} />
                  </div>
                  <h3 className="modal-title">Table Requested</h3>
                  <p className="modal-subtitle" style={{ marginBottom: '1.5rem' }}>
                    Thank you, <strong style={{ color: 'var(--cream)' }}>{name}</strong>. Your
                    table for <strong style={{ color: 'var(--cream)' }}>{guests}</strong> on{' '}
                    <strong style={{ color: 'var(--cream)' }}>{date}</strong> at{' '}
                    <strong style={{ color: 'var(--gold-bright)' }}>{time}</strong> is held for
                    confirmation.
                  </p>
                  <button type="button" className="btn btn-secondary" onClick={handleClose}>
                    Return to FLAVORA
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
