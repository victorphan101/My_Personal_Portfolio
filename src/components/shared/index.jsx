import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CountUp, InView, TextEffect } from '../motion-primitives';
import { LENS_LABELS, LENS_ROLE_IDS, detailPath } from '../../data';

/** Section/page heading with the per-word blur reveal. */
export const PageHeader = ({ title, subtitle, as = 'h1' }) => (
  <header className="page-header">
    <TextEffect as={as} per="word" preset="fade-in-blur" className="section__title">
      {title}
    </TextEffect>
    {subtitle && (
      <TextEffect as="p" per="line" preset="fade" delay={0.25} className="section__subtitle">
        {subtitle}
      </TextEffect>
    )}
  </header>
);

/** Filter chips with a sliding active pill (shared layoutId). */
export const FilterBar = ({ options, value, onChange, id }) => (
  <div className="filter-bar" role="tablist">
    {options.map((opt) => {
      const active = value === opt.value;
      return (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={active}
          className={`filter-bar__item ${active ? 'filter-bar__item--active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {active && (
            <motion.span
              layoutId={`filter-pill-${id}`}
              className="filter-bar__pill"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            />
          )}
          <span className="filter-bar__label">
            {opt.label}
            {typeof opt.count === 'number' && <span className="filter-bar__count">{opt.count}</span>}
          </span>
        </button>
      );
    })}
  </div>
);

export const lensFilterOptions = (items, extra = []) => [
  { value: 'all', label: 'All', count: items.length },
  ...['swe', 'ba', 'ae', 'personal']
    .map((lens) => ({ value: lens, label: LENS_LABELS[lens], count: items.filter((i) => i.lenses?.includes(lens)).length }))
    .filter((o) => o.count > 0),
  ...extra,
];

export const LensChips = ({ lenses = [] }) => (
  <div className="lens-chips">
    {lenses.map((lens) => (
      <Link key={lens} to={`/about/${LENS_ROLE_IDS[lens]}`} className="lens-chip" onClick={(e) => e.stopPropagation()}>
        {LENS_LABELS[lens]}
      </Link>
    ))}
  </div>
);

/** Image, or a monochrome typographic tile when there is no photo. */
export const Thumb = ({ item, className = '' }) =>
  item.image ? (
    <img src={item.image} alt="" className={`thumb ${className}`} loading="lazy" />
  ) : (
    <div className={`thumb thumb--placeholder ${className}`} aria-hidden="true">
      <span>{initials(item.org || item.title)}</span>
    </div>
  );

const initials = (text) =>
  text
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && w[0] === w[0].toUpperCase())
    .slice(0, 3)
    .map((w) => w[0])
    .join('');

/** Card used on the Experience / Projects / Leadership pages. */
export const ItemCard = ({ item, showImage = true, compact = false }) => {
  const navigate = useNavigate();
  const go = () => navigate(detailPath(item.slug));
  return (
    <motion.article
      layout
      className={`item-card ${compact ? 'item-card--compact' : ''}`}
      onClick={go}
      onKeyDown={(e) => e.key === 'Enter' && go()}
      tabIndex={0}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
    >
      {showImage && <Thumb item={item} className="item-card__img" />}
      <div className="item-card__body">
        <span className="item-card__period">
          {item.period}
          {item.inProgress && <span className="item-card__badge">In progress</span>}
        </span>
        <h3 className="item-card__title">{item.title}</h3>
        <h4 className="item-card__org">{item.org}</h4>
        {!compact && item.summary && <p className="item-card__summary">{item.summary}</p>}
        <div className="item-card__footer">
          <LensChips lenses={item.lenses} />
          <span className="item-card__more">
            Details <i className="bx bx-right-arrow-alt"></i>
          </span>
        </div>
      </div>
    </motion.article>
  );
};

/** "99.9%", "$100K+", "952" → animated count-up; non-numeric stats render as text. */
export const StatValue = ({ value, className = '' }) => {
  const match = /^(\D*)([\d,.]+)(.*)$/.exec(value);
  if (!match) return <span className={className}>{value}</span>;
  const [, prefix, num, suffix] = match;
  const n = Number(num.replace(/,/g, ''));
  if (!Number.isInteger(n)) return <span className={className}>{value}</span>;
  return <CountUp to={n} prefix={prefix} suffix={suffix} className={className} />;
};

export const Reveal = InView;
