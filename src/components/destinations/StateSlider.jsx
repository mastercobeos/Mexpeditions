'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import StateCard from './StateCard';
import styles from './StateSlider.module.css';

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScroll(node, target, duration) {
  if (!node) return;
  const start = node.scrollLeft;
  const distance = target - start;
  if (Math.abs(distance) < 1) return;
  const startTime = performance.now();

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    node.scrollLeft = start + distance * easeInOutCubic(progress);
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

export default function StateSlider({ states, currentSlug, limit = 10, autoplay = true }) {
  const filtered = states.filter((s) => s.slug !== currentSlug).slice(0, limit);
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const node = trackRef.current;
    if (!node) return;
    setCanPrev(node.scrollLeft > 4);
    setCanNext(node.scrollLeft < node.scrollWidth - node.clientWidth - 4);
  }, []);

  const goByArrow = useCallback((direction) => {
    const node = trackRef.current;
    if (!node) return;
    const step = node.clientWidth * 0.7;
    const max = node.scrollWidth - node.clientWidth;
    let target = node.scrollLeft + direction * step;
    if (target > max - 2) target = 0;
    if (target < 2) target = max;
    smoothScroll(node, target, 900);
  }, []);

  const goByAuto = useCallback(() => {
    const node = trackRef.current;
    if (!node) return;
    const card = node.querySelector('li');
    const cardWidth = card ? card.offsetWidth + 12 : 160;
    const max = node.scrollWidth - node.clientWidth;
    let target = node.scrollLeft + cardWidth;
    if (target > max - 2) target = 0;
    smoothScroll(node, target, 1600);
  }, []);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    updateButtons();
    node.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    return () => {
      node.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons]);

  useEffect(() => {
    if (!autoplay || filtered.length <= 1) return;
    const node = trackRef.current;
    if (!node) return;
    let paused = false;
    const onEnter = () => { paused = true; };
    const onLeave = () => { paused = false; };
    node.addEventListener('mouseenter', onEnter);
    node.addEventListener('mouseleave', onLeave);
    const interval = setInterval(() => {
      if (!paused) goByAuto();
    }, 3500);
    return () => {
      clearInterval(interval);
      node.removeEventListener('mouseenter', onEnter);
      node.removeEventListener('mouseleave', onLeave);
    };
  }, [autoplay, filtered.length, goByAuto]);

  if (filtered.length === 0) return null;

  return (
    <div className={styles.frame}>
      <div className={styles.slider} role="region" aria-label="States slider">
        <button
          type="button"
          className={clsx(styles.arrow, styles.arrowLeft)}
          onClick={() => goByArrow(-1)}
          disabled={!canPrev}
          aria-label="Previous"
        >
          <ChevronLeft size={20} strokeWidth={2} />
        </button>
        <ul className={styles.track} ref={trackRef}>
          {filtered.map((state) => (
            <li key={state.slug} className={styles.item}>
              <StateCard state={state} />
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={clsx(styles.arrow, styles.arrowRight)}
          onClick={() => goByArrow(1)}
          disabled={!canNext}
          aria-label="Next"
        >
          <ChevronRight size={20} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
