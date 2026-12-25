import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Wine } from 'lucide-react';

export default function DishModal({ dish, onClose, onReserve }) {
  useEffect(() => {
    if (!dish) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel modal-panel-wide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close dish details"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            <div className="dish-modal-media">
              <img src={dish.image} alt={dish.name} />
              <span className="dish-tag">{dish.tag}</span>
            </div>

            <div className="dish-modal-content">
              <div className="section-eyebrow" style={{ marginBottom: 0 }}>
                <span>Signature Dish</span>
              </div>
              <h3 id="dish-modal-title" className="modal-title" style={{ marginBottom: 0 }}>
                {dish.name}
              </h3>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.6rem',
                  color: 'var(--gold-bright)',
                }}
              >
                {dish.price}
              </div>
              <p
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 300,
                  lineHeight: 1.75,
                  color: 'var(--cream-soft)',
                }}
              >
                {dish.notes}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.75rem 0',
                  borderTop: '1px solid rgba(245, 239, 230, 0.08)',
                  borderBottom: '1px solid rgba(245, 239, 230, 0.08)',
                  fontSize: '0.78rem',
                  color: 'var(--cream-muted)',
                }}
              >
                <Wine size={15} color="var(--gold)" />
                <span>Sommelier pairing:</span>
                <strong style={{ color: 'var(--cream)', fontWeight: 500 }}>{dish.pairing}</strong>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: '0.4rem', width: '100%' }}
                onClick={() => {
                  onClose();
                  onReserve();
                }}
              >
                Book a Table
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
