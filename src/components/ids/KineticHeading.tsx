'use client';

import { Fragment, useRef, type ElementType } from 'react';
import { gsap, useGsap } from './motion';

interface KineticHeadingProps {
  as?: ElementType;
  text: string;
  /** Words (exact match, punctuation stripped) to render in the accent colour. */
  accent?: string[];
  className?: string;
  accentClassName?: string;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
  delay?: number;
  id?: string;
}

/**
 * Progressive word-by-word reveal. The full sentence is always in the DOM as
 * plain text, so it is readable by search engines and screen readers, and it
 * stays fully visible when motion is reduced or JavaScript is unavailable.
 */
export default function KineticHeading({
  as: Tag = 'h2',
  text,
  accent = [],
  className = '',
  accentClassName = 'text-[var(--ids-orange)]',
  immediate = false,
  delay = 0,
  id,
}: KineticHeadingProps) {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, () => {
    const words = ref.current?.querySelectorAll('.ids-word-inner');
    if (!words?.length) return;
    gsap.from(words, {
      yPercent: 110,
      opacity: 0,
      rotate: 2,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.055,
      delay,
      scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
    });
  });

  const clean = (w: string) => w.replace(/[^\p{L}\p{N}'-]/gu, '');
  const words = text.split(' ');

  return (
    <Tag ref={ref} id={id} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="ids-word overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className={`ids-word-inner inline-block ${accent.includes(clean(word)) ? accentClassName : ''}`}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  );
}
