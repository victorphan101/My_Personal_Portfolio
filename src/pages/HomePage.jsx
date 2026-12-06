import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Home from '../components/home/Home';
import About from '../components/about/About';
import Skills from '../components/skills/Skills';
import { AnimatedGroup, CountUp, InView, Spotlight } from '../components/motion-primitives';
import { ItemCard, PageHeader } from '../components/shared';
import { projects, roles, work } from '../data';
import './pages.css';

const stats = [
  { to: projects.length, suffix: '', label: 'software & analytics projects' },
  { to: 4, suffix: '', label: 'pro sports franchises worked with' },
  { to: 100, prefix: '$', suffix: 'K+', label: 'raised for community events' },
  { to: 20000, suffix: '+', label: 'campus members served' },
];

const RoleCard = ({ role, index }) => (
  <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}>
    <Link to={role.path} className="role-card">
      <Spotlight size={280} />
      <div className="role-card__top">
        <span className="role-card__icon">
          <i className={role.icon}></i>
        </span>
        <span className="role-card__index">0{index + 1}</span>
      </div>
      <h3 className="role-card__title">{role.label}</h3>
      <p className="role-card__tagline">{role.tagline}</p>
      <p className="role-card__tags">{role.tags}</p>
      <span className="role-card__cta">
        Explore <i className="bx bx-right-arrow-alt"></i>
      </span>
    </Link>
  </motion.div>
);

const HomePage = () => (
  <>
    <Home />

    <section className="stats container">
      <AnimatedGroup preset="blur-slide" inView className="stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="stats__item">
            <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} className="stats__value" />
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </AnimatedGroup>
    </section>

    <section className="section roles" id="roles">
      <div className="container">
        <PageHeader as="h2" title="Who are you looking for?" subtitle="Pick a side of me to explore" />
        <AnimatedGroup preset="blur-slide" inView className="roles__grid" stagger={0.1}>
          {roles.map((role, i) => (
            <RoleCard key={role.id} role={role} index={i} />
          ))}
        </AnimatedGroup>
      </div>
    </section>

    <About />

    <section className="section">
      <div className="container">
        <PageHeader as="h2" title="Latest highlights" subtitle="What I’m working on right now" />
        <AnimatedGroup preset="blur-slide" inView className="card-grid">
          {work.slice(0, 3).map((item) => (
            <ItemCard key={item.slug} item={item} showImage={false} />
          ))}
        </AnimatedGroup>
        <div className="center-row">
          <Link to="/experience" className="text-link">
            See all experience <i className="bx bx-right-arrow-alt"></i>
          </Link>
        </div>
      </div>
    </section>

    <Skills />

    <section className="section">
      <InView className="container">
        <div className="cta-band">
          <div>
            <h2>Let’s build, analyze or sell something together.</h2>
            <p>Open to software, analytics and sports business opportunities in Los Angeles & Orange County.</p>
          </div>
          <Link to="/contact" className="button button--flex">
            Get in touch <i className="uil uil-message button__icon"></i>
          </Link>
        </div>
      </InView>
    </section>
  </>
);

export default HomePage;
