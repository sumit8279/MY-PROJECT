import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { HERO_VIDEOS } from '../data/menu.js';

const REEL_DURATION_MS = 7500;

export default function Hero({ onExploreClick, onReserveClick }) {
  const heroRef = useRef(null);
  const videoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState({});
  const [failedMap, setFailedMap] = useState({});

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on scroll
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const anyVideoPlayable = HERO_VIDEOS.some((clip) => !failedMap[clip.id] && loadedMap[clip.id]);

  // Ensure muted autoplay works cleanly across desktop & mobile (including iOS Safari)
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      if (idx === activeIndex) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    });
  }, [activeIndex]);

  // Cycle seamlessly between cinematic food shots
  useEffect(() => {
    if (HERO_VIDEOS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, REEL_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const lineVariants = {
    hidden: { y: '105%', opacity: 0 },
    visible: (delay) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 1.05,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section id="hero" ref={heroRef} className="hero" aria-label="FLAVORA Hero">
      {/* Parallax Cinematic Video Background */}
      <motion.div className="hero-media" style={{ y: mediaY, scale: mediaScale }}>
        {/* High-res poster fallback with subtle Ken Burns motion */}
        <img
          src="/images/flavora-hero-poster.jpg"
          alt="FLAVORA signature gourmet wagyu burger with melting aged cheese"
          className="hero-poster-fallback"
          fetchPriority="high"
          style={{ opacity: anyVideoPlayable ? 0.12 : 1, transition: 'opacity 1.2s ease' }}
        />

        {/* Real Cinematic Food Video Reel */}
        {HERO_VIDEOS.map((clip, idx) => {
          const isCurrent = idx === activeIndex;
          const isReady = loadedMap[clip.id] && !failedMap[clip.id];
          return (
            <video
              key={clip.id}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              className={`hero-video ${isCurrent && isReady ? 'active' : ''}`}
              autoPlay
              loop
              muted
              playsInline
              preload={idx === 0 ? 'auto' : 'metadata'}
              poster={clip.poster}
              aria-hidden="true"
              onCanPlay={() =>
                setLoadedMap((prev) => (prev[clip.id] ? prev : { ...prev, [clip.id]: true }))
              }
              onError={() =>
                setFailedMap((prev) => (prev[clip.id] ? prev : { ...prev, [clip.id]: true }))
              }
            >
              <source src={clip.src} type="video/mp4" />
            </video>
          );
        })}
      </motion.div>

      {/* Dark Cinema Overlays for Crisp Typography */}
      <div className="hero-overlay-base" aria-hidden="true" />
      <div className="hero-overlay-glow" aria-hidden="true" />

      {/* Main Hero Copy */}
      <motion.div
        className="container hero-content"
        style={{ y: copyY, opacity: copyOpacity }}
      >
        <div className="hero-copy">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span>FLAVORA · Est. 2026</span>
          </motion.div>

          <h1 className="hero-title">
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.04em' }}>
              <motion.span
                style={{ display: 'block' }}
                custom={0.32}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                Taste Beyond
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
              <motion.span
                style={{ display: 'block' }}
                custom={0.48}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
              >
                <em>Imagination.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
          >
            Crafted with Passion. Served with Perfection.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.86, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" className="btn btn-primary" onClick={onExploreClick}>
              <span>Explore Menu</span>
              <ArrowDownRight size={16} strokeWidth={2} />
            </button>

            <button type="button" className="btn btn-secondary" onClick={onReserveClick}>
              Book a Table
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Minimal Scroll Cue & Cinematic Reel Chapters */}
      <motion.div
        className="hero-bottom-bar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.15 }}
      >
        <div className="container hero-bottom-inner">
          <a href="#menu" className="scroll-cue">
            <span className="scroll-cue-track" aria-hidden="true">
              <span className="scroll-cue-dot" />
            </span>
            <span>Scroll to Explore</span>
          </a>

          <div className="reel-controls">
            <div className="reel-chapters" role="tablist" aria-label="Culinary film chapters">
              {HERO_VIDEOS.map((clip, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`reel-chapter-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span>{`0${idx + 1}`}</span>
                    <span>{clip.label}</span>
                    <span className="reel-chapter-bar" aria-hidden="true">
                      {isActive && (
                        <motion.span
                          key={`${clip.id}-${activeIndex}`}
                          className="reel-chapter-progress"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: REEL_DURATION_MS / 1000, ease: 'linear' }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
