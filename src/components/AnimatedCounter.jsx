import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export default function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  duration = 1150,
  children,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [counterState, setCounterState] = useState({
    value: target,
    progress: 1,
  });
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCounterState({ value: target, progress: 1 });
      return undefined;
    }

    if (!isInView && !hasAnimatedRef.current) {
      setCounterState({ value: 0, progress: 0 });
      return undefined;
    }

    if (isInView && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;
      let frameId = 0;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const linear = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - linear, 3);
        setCounterState({
          value: Math.round(target * eased),
          progress: eased,
        });

        if (linear < 1) {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      frameId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(frameId);
    }

    return undefined;
  }, [isInView, target, duration, prefersReducedMotion]);

  const formatted = `${prefix}${counterState.value}${suffix}`;

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {typeof children === 'function'
        ? children({
            value: counterState.value,
            progress: counterState.progress,
            formatted,
          })
        : formatted}
    </span>
  );
}
