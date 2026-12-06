import React from 'react';
import { motion } from 'motion/react';
import './home.css';
import Social from './Social';
import Data from './Data';
import ScrollDown from './ScrollDown';
import { useIntroDone } from '../intro/IntroContext';

const Home = () => {
  const ready = useIntroDone();
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <div className="home__content grid">
          <Social />

          <motion.div
            className="home__img"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.9, delay: 0.3 }}
          />

          <Data />
        </div>

        <ScrollDown />
      </div>
    </section>
  );
};

export default Home;
