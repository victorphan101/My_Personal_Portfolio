import React, { forwardRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FilterBar, LensChips, PageHeader, lensFilterOptions } from '../components/shared';
import { detailPath, work } from '../data';
import './pages.css';

const VALID = ['all', 'swe', 'ba', 'ae', 'personal'];

const TimelineItem = forwardRef(({ item }, ref) => {
  const navigate = useNavigate();
  const go = () => navigate(detailPath(item.slug));
  const current = /present/i.test(item.period);
  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(4px)', transition: { duration: 0.15 } }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
      className="timeline-item"
      onClick={go}
      onKeyDown={(e) => e.key === 'Enter' && go()}
      tabIndex={0}
    >
      <div className="timeline-item__when">
        {current && <span className="timeline-item__now">Current</span>}
        <span>{item.period}</span>
        {item.location && <span>{item.location}</span>}
      </div>
      <div>
        <h3 className="timeline-item__title">{item.title}</h3>
        <h4 className="timeline-item__org">{item.org}</h4>
        <ul className="timeline-item__list">
          {item.highlights.slice(0, 2).map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <div className="timeline-item__footer">
          <LensChips lenses={item.lenses} />
          <span className="item-card__more">
            Full details <i className="bx bx-right-arrow-alt"></i>
          </span>
        </div>
      </div>
    </motion.article>
  );
});

const ExperiencePage = () => {
  const [params, setParams] = useSearchParams();
  const initial = VALID.includes(params.get('lens')) ? params.get('lens') : 'all';
  const [lens, setLens] = useState(initial);

  const change = (value) => {
    setLens(value);
    setParams(value === 'all' ? {} : { lens: value }, { replace: true });
  };

  const items = lens === 'all' ? work : work.filter((i) => i.lenses.includes(lens));

  return (
    <section className="page">
      <div className="container">
        <PageHeader title="Experience" subtitle="Jobs and internships across engineering, analytics and sports business" />
        <FilterBar id="experience" options={lensFilterOptions(work)} value={lens} onChange={change} />
        <motion.div layout className="timeline">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <TimelineItem key={item.slug} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperiencePage;
