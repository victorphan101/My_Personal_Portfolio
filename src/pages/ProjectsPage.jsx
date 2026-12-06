import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FilterBar, ItemCard, PageHeader, lensFilterOptions } from '../components/shared';
import { projects } from '../data';
import './pages.css';

const ProjectsPage = () => {
  const [lens, setLens] = useState('all');
  const items = lens === 'all' ? projects : projects.filter((p) => p.lenses.includes(lens));

  return (
    <section className="page">
      <div className="container">
        <PageHeader title="Projects" subtitle="Hackathons, capstones, research and analytics case studies" />
        <FilterBar id="projects" options={lensFilterOptions(projects)} value={lens} onChange={setLens} />
        <motion.div layout className="card-grid">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.slug}
                layout
                initial={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
              >
                <ItemCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsPage;
