import React from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { AnimatedGroup, TextEffect } from '../../../components/motion-primitives';
import { LensChips, Thumb } from '../../../components/shared';
import { getItem } from '../../../data';
import './PortfolioItem.css';

const BACK = {
  work: { to: '/experience', label: 'Experience' },
  leadership: { to: '/leadership', label: 'Leadership & Volunteer' },
  volunteer: { to: '/leadership', label: 'Leadership & Volunteer' },
  project: { to: '/projects', label: 'Projects' },
  program: { to: '/credentials', label: 'Credentials' },
};

const KIND_LABEL = { work: 'Experience', leadership: 'Leadership', volunteer: 'Volunteer', project: 'Project', program: 'Program' };

const PortfolioItem = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const item = getItem(slug);

  if (!item) return <Navigate to="/" replace />;

  const back = BACK[item.kind] || BACK.work;
  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate(back.to);
  };

  return (
    <section className="portfolio-item section">
      <div className="portfolio-item__container container">
        <motion.button
          type="button"
          onClick={handleBack}
          className="portfolio-item__back"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.96 }}
        >
          <i className="bx bx-left-arrow-alt"></i> Back
        </motion.button>

        <div className="portfolio-item__hero">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', bounce: 0.2, duration: 0.7 }}
          >
            <Thumb item={item} className="portfolio-item__image" />
          </motion.div>

          <div className="portfolio-item__content">
            <span className="portfolio-item__category">{KIND_LABEL[item.kind]}</span>
            <TextEffect as="h1" per="word" preset="fade-in-blur" className="portfolio-item__title">
              {item.title}
            </TextEffect>
            <h2 className="portfolio-item__company">{item.org}</h2>

            <p className="portfolio-item__period">
              {item.period}
              {item.location ? ` · ${item.location}` : ''}
            </p>

            {item.summary && <p className="portfolio-item__summary">{item.summary}</p>}

            {item.lenses?.length > 0 && (
              <div className="portfolio-item__lenses">
                <span className="portfolio-item__meta-label">Shows my</span>
                <LensChips lenses={item.lenses} />
              </div>
            )}
          </div>
        </div>

        {item.highlights?.length > 0 && (
          <div className="portfolio-item__section">
            <h3 className="portfolio-item__section-title">Highlights</h3>
            <AnimatedGroup preset="blur-slide" delay={0.2} className="portfolio-item__highlights">
              {item.highlights.map((h) => (
                <p key={h} className="portfolio-item__highlight">
                  {h}
                </p>
              ))}
            </AnimatedGroup>
          </div>
        )}

        {item.tools?.length > 0 && (
          <div className="portfolio-item__section">
            <h3 className="portfolio-item__section-title">Tools & skills</h3>
            <div className="chip-row">
              {item.tools.map((t) => (
                <span key={t} className="chip chip--lg">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {item.links?.length > 0 && (
          <div className="portfolio-item__links">
            {item.links.map((link) => (
              <motion.a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="portfolio-item__link"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {link.label} <i className="bx bx-link-external"></i>
              </motion.a>
            ))}
          </div>
        )}

        {!item.highlights?.length && !item.summary && (
          <p className="portfolio-item__summary">More details coming soon.</p>
        )}
      </div>
    </section>
  );
};

export default PortfolioItem;
