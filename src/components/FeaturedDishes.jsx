import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_DISHES } from '../data/menu.js';

export default function FeaturedDishes({ onSelectDish }) {
  return (
    <section id="menu" className="featured" aria-label="Featured Dishes">
      <div className="container">
        <div id="about" className="featured-header">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-eyebrow">
              <span className="hero-eyebrow-line" aria-hidden="true" />
              <span>Signature Selection</span>
            </div>
            <h2 className="section-title">
              Curated for the <em>Senses</em>
            </h2>
          </motion.div>

          <motion.p
            className="section-lead"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            Open-flame mastery, rare seasonal ingredients, and timeless precision — three icons
            that define the FLAVORA kitchen.
          </motion.p>
        </div>

        <div className="dishes-grid">
          {FEATURED_DISHES.map((dish, idx) => (
            <motion.button
              key={dish.id}
              type="button"
              className="dish-card"
              onClick={() => onSelectDish(dish)}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="dish-image-wrap">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="dish-image"
                  loading="lazy"
                />
                <div className="dish-image-overlay" aria-hidden="true" />
                <span className="dish-tag">{dish.tag}</span>
              </div>

              <div className="dish-body">
                <div className="dish-top-row">
                  <h3 className="dish-name">{dish.name}</h3>
                  <span className="dish-price">{dish.price}</span>
                </div>
                <p className="dish-desc">{dish.shortDesc}</p>
                <div className="dish-meta-row">
                  <span>{dish.pairing}</span>
                  <span className="dish-view-cue">
                    Details
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
