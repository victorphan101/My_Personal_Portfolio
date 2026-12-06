/**
 * Plain-CSS ports of motion-primitives (motion-primitives.com, MIT, @ibelick).
 * The upstream components use Tailwind; this site doesn't, so the class names were
 * swapped for local CSS in motion.css. Prop names match the upstream APIs.
 */
import React, { Children, cloneElement, useEffect, useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import './motion.css';

/* ---------------- TextEffect ---------------- */
const presetItems = {
  blur: { hidden: { opacity: 0, filter: 'blur(12px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
  'fade-in-blur': {
    hidden: { opacity: 0, y: 18, filter: 'blur(12px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
  },
  scale: { hidden: { opacity: 0, scale: 0 }, visible: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
};

const motionTags = {};
const getMotionTag = (tag) => {
  if (typeof tag !== 'string') return motion.create(tag);
  if (!motionTags[tag]) motionTags[tag] = motion.create(tag);
  return motionTags[tag];
};

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  preset = 'fade',
  delay = 0,
  speedReveal = 1,
  trigger = true,
  className = '',
  onAnimationComplete,
}) {
  const text = String(children);
  const segments = per === 'char' ? text.split('') : per === 'line' ? text.split('\n') : text.split(/(\s+)/);
  const Tag = getMotionTag(as);
  const stagger = (per === 'char' ? 0.03 : per === 'word' ? 0.05 : 0.1) / speedReveal;

  const container = {
    hidden: { transition: { staggerChildren: stagger, staggerDirection: -1 } },
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <AnimatePresence mode="popLayout">
      {trigger && (
        <Tag
          className={className}
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={container}
          onAnimationComplete={onAnimationComplete}
          aria-label={text}
        >
          {segments.map((segment, i) => (
            <motion.span
              key={`${per}-${i}-${segment}`}
              aria-hidden="true"
              variants={presetItems[preset] || presetItems.fade}
              className={per === 'line' ? 'mp-line' : 'mp-inline'}
            >
              {segment}
            </motion.span>
          ))}
        </Tag>
      )}
    </AnimatePresence>
  );
}

/* ---------------- TextLoop ---------------- */
export function TextLoop({ children, className = '', interval = 2.4, onIndexChange, trigger = true }) {
  const [index, setIndex] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    if (!trigger) return undefined;
    const id = setInterval(() => {
      setIndex((current) => {
        const next = (current + 1) % items.length;
        onIndexChange?.(next);
        return next;
      });
    }, interval * 1000);
    return () => clearInterval(id);
  }, [items.length, interval, onIndexChange, trigger]);

  return (
    <span className={`mp-text-loop ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          className="mp-text-loop__item"
          initial={{ y: 20, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -20, opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------------- AnimatedGroup ---------------- */
const groupPresets = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: 'blur(4px)' }, visible: { opacity: 1, filter: 'blur(0px)' } },
  'blur-slide': {
    hidden: { opacity: 0, filter: 'blur(4px)', y: 20 },
    visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } },
  },
};

export function AnimatedGroup({ children, className = '', preset = 'blur-slide', as = 'div', stagger = 0.08, delay = 0, inView = false }) {
  const Tag = getMotionTag(as);
  const container = { hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const viewProps = inView
    ? { whileInView: 'visible', viewport: { once: true, margin: '0px 0px -80px 0px' } }
    : { animate: 'visible' };
  return (
    <Tag className={className} initial="hidden" variants={container} {...viewProps}>
      {Children.map(children, (child, i) =>
        child ? (
          <motion.div key={i} variants={groupPresets[preset] || groupPresets.fade} className="mp-group-item">
            {child}
          </motion.div>
        ) : null
      )}
    </Tag>
  );
}

/* ---------------- InView ---------------- */
export function InView({
  children,
  as = 'div',
  className = '',
  variants = { hidden: { opacity: 0, y: 28, filter: 'blur(4px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } },
  transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  viewOptions = { once: true, margin: '0px 0px -80px 0px' },
  ...rest
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, viewOptions);
  const Tag = getMotionTag(as);
  return (
    <Tag
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={transition}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ---------------- AnimatedNumber (+ count-up on view) ---------------- */
export function AnimatedNumber({ value, className = '', springOptions = { bounce: 0, duration: 1800 }, format }) {
  const spring = useSpring(value, springOptions);
  const display = useTransform(spring, (current) =>
    format ? format(current) : Math.round(current).toLocaleString('en-US')
  );
  useEffect(() => {
    spring.set(value);
  }, [spring, value]);
  return <motion.span className={`mp-number ${className}`}>{display}</motion.span>;
}

export function CountUp({ to, prefix = '', suffix = '', className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  return (
    <span ref={ref} className={className}>
      {prefix}
      {reduce ? to.toLocaleString('en-US') : <AnimatedNumber value={isInView ? to : 0} />}
      {suffix}
    </span>
  );
}

/* ---------------- AnimatedBackground ---------------- */
export function AnimatedBackground({
  children,
  defaultValue = null,
  onValueChange,
  className = '',
  enableHover = false,
  transition = { type: 'spring', bounce: 0.2, duration: 0.35 },
}) {
  const [activeId, setActiveId] = useState(defaultValue);
  const uniqueId = useId();

  useEffect(() => {
    setActiveId(defaultValue);
  }, [defaultValue]);

  const handleSet = (id) => {
    setActiveId(id);
    onValueChange?.(id);
  };

  return Children.map(children, (child, index) => {
    const id = child.props['data-id'];
    const interactionProps = enableHover
      ? { onMouseEnter: () => handleSet(id), onMouseLeave: () => handleSet(defaultValue) }
      : { onClick: () => handleSet(id) };

    return cloneElement(
      child,
      {
        key: index,
        className: `${child.props.className || ''} mp-bg-host`,
        'data-checked': activeId === id ? 'true' : 'false',
        ...interactionProps,
      },
      <>
        <AnimatePresence initial={false}>
          {activeId === id && (
            <motion.div
              layoutId={`background-${uniqueId}`}
              className={`mp-bg ${className}`}
              transition={transition}
              initial={{ opacity: defaultValue ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>
        <span className="mp-bg-content">{child.props.children}</span>
      </>
    );
  });
}

/* ---------------- Spotlight ---------------- */
export function Spotlight({ size = 260, className = '' }) {
  const ref = useRef(null);
  const [parent, setParent] = useState(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useSpring(0, { bounce: 0 });
  const mouseY = useSpring(0, { bounce: 0 });
  const left = useTransform(mouseX, (x) => `${x - size / 2}px`);
  const top = useTransform(mouseY, (y) => `${y - size / 2}px`);

  useEffect(() => {
    if (!ref.current) return undefined;
    const p = ref.current.parentElement;
    if (!p) return undefined;
    setParent(p);
    const move = (e) => {
      const r = p.getBoundingClientRect();
      mouseX.set(e.clientX - r.left);
      mouseY.set(e.clientY - r.top);
    };
    const enter = () => setHovered(true);
    const leave = () => setHovered(false);
    p.addEventListener('mousemove', move);
    p.addEventListener('mouseenter', enter);
    p.addEventListener('mouseleave', leave);
    return () => {
      p.removeEventListener('mousemove', move);
      p.removeEventListener('mouseenter', enter);
      p.removeEventListener('mouseleave', leave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`mp-spotlight ${className}`}
      style={{ width: size, height: size, left, top, opacity: parent && hovered ? 1 : 0 }}
    />
  );
}

/* ---------------- Magnetic ---------------- */
export function Magnetic({ children, intensity = 0.25, range = 90, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 26.7, damping: 4.1, mass: 0.2 });
  const sy = useSpring(y, { stiffness: 26.7, damping: 4.1, mass: 0.2 });

  useEffect(() => {
    if (reduce) return undefined;
    const move = (e) => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) <= range) {
        x.set(dx * intensity);
        y.set(dy * intensity);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [intensity, range, reduce, x, y]);

  return (
    <motion.span ref={ref} className={`mp-magnetic ${className}`} style={{ x: sx, y: sy }}>
      {children}
    </motion.span>
  );
}
