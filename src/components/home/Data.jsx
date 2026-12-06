import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedGroup, Magnetic, TextEffect, TextLoop } from '../motion-primitives';
import { useIntroDone } from '../intro/IntroContext';

const Data = () => {
  const ready = useIntroDone();
  const [hover, setHover] = useState(false);

  return (
    <div className="home__data">
      <h1 className="home__title" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <TextEffect as="span" per="char" preset="fade-in-blur" trigger={ready} className="home__first">
          Victor
        </TextEffect>{' '}
        <span className="home__last">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={hover ? 'prime' : 'phan'}
              initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
              animate={ready ? { y: 0, opacity: 1, filter: 'blur(0px)' } : { opacity: 0 }}
              exit={{ y: '-60%', opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: hover ? 0 : 0.2 }}
              className="home__last-word"
            >
              {hover ? 'PrimeTime' : 'Phan'}
            </motion.span>
          </AnimatePresence>
        </span>
      </h1>

      <h3 className="home__subtitle">
        <TextLoop interval={2.4} trigger={ready} className="home__role">
          <span>Software Engineer</span>
          <span>Business Analyst</span>
          <span>Account Executive</span>
        </TextLoop>
      </h3>

      {ready && (
        <AnimatedGroup preset="blur-slide" delay={0.45} stagger={0.12}>
          <p className="home__description">
            I build software, turn data into decisions, and sell the experience. From full-stack apps and Power BI
            dashboards to the founding ticket sales team of a pro volleyball franchise in Los Angeles.
          </p>

          <div className="home__actions">
            <Magnetic>
              <a href="#roles" className="button button--flex">
                Choose a side
                <i className="uil uil-arrow-down button__icon"></i>
              </a>
            </Magnetic>
            <Magnetic>
              <Link to="/contact" className="button button--ghost button--flex">
                Reach out
              </Link>
            </Magnetic>
          </div>
        </AnimatedGroup>
      )}
    </div>
  );
};

export default Data;
