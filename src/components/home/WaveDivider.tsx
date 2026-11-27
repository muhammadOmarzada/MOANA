'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

const WAVE_TEXT_UNIT = 'this is our concept \u00A0~\u00A0 ';
const REPEATED_WAVE_TEXT = Array.from({ length: 22 }, () => WAVE_TEXT_UNIT).join('');

// Smooth continuous sinusoidal S-curve extending well beyond [0..1440] viewBox bounds
// Peak (y=33) at x=280, Trough (y=81) at x=880, Peak (y=33) at x=1480
const WAVE_PATH =
  'M -920 33 ' +
  'C -700 33, -540 81, -320 81 ' +
  'C -100 81, 60 33, 280 33 ' +
  'C 500 33, 660 81, 880 81 ' +
  'C 1100 81, 1260 33, 1480 33 ' +
  'C 1700 33, 1860 81, 2080 81 ' +
  'C 2300 81, 2460 33, 2680 33';

export default function WaveDivider() {
  const pathId = useId();
  const measureRef = useRef<SVGTextElement>(null);
  const [loopMetrics, setLoopMetrics] = useState<{ length: number; animate: boolean }>({
    length: 0,
    animate: false,
  });

  useEffect(() => {
    let active = true;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      if (!active || !measureRef.current) return;
      const len = measureRef.current.getComputedTextLength();
      if (len > 0) {
        setLoopMetrics({ length: len, animate: !prefersReducedMotion });
      }
    };

    const rafId = requestAnimationFrame(measure);
    if (typeof document !== 'undefined' && document.fonts) {
      document.fonts.ready.then(() => {
        if (active) {
          requestAnimationFrame(measure);
        }
      });
    }

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="w-full overflow-hidden bg-gradient-to-b from-[#FBFEFF] to-white pt-3 sm:pt-4 lg:pt-5 pb-1 sm:pb-2"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 114"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24 md:h-24 lg:h-28 xl:h-32 block"
      >
        <defs>
          <path id={pathId} d={WAVE_PATH} />
        </defs>

        {/* Hidden ruler to measure exact rendered pixel width of one phrase in Mansalva */}
        <text
          ref={measureRef}
          x="-9999"
          y="-9999"
          className="mansalva-regular"
          fontSize="17"
          letterSpacing="0.6"
          opacity="0"
        >
          {WAVE_TEXT_UNIT}
        </text>

        {/* Solid #197680 Wave Ribbon */}
        <path
          d={WAVE_PATH}
          stroke="#197680"
          strokeWidth="34"
          strokeLinecap="round"
        />

        {/* Continuous Looping White Mansalva Text along the Curve */}
        <text
          fill="#ffffff"
          className="mansalva-regular"
          fontSize="17"
          letterSpacing="0.6"
          dominantBaseline="central"
        >
          <textPath href={`#${pathId}`} startOffset={0}>
            {REPEATED_WAVE_TEXT}
            {loopMetrics.animate && (
              <animate
                attributeName="startOffset"
                from={0}
                to={loopMetrics.length}
                dur="6s"
                repeatCount="indefinite"
              />
            )}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
