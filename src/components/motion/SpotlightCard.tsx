import { CSSProperties, ReactNode, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  tilt?: boolean;
  as?: 'div' | 'article';
}

/**
 * Glass surface with zero-re-render CSS radial spotlight tracking
 * and optional subtle 3D desktop perspective tilt.
 */
export function SpotlightCard({
  children,
  className = '',
  style,
  tilt = false,
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotX = useSpring(rotateX, { stiffness: 220, damping: 24 });
  const springRotY = useSpring(rotateY, { stiffness: 220, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    ref.current.style.setProperty('--mx', `${px}px`);
    ref.current.style.setProperty('--my', `${py}px`);

    if (tilt && !prefersReducedMotion && e.pointerType === 'mouse') {
      const nx = (px / rect.width) - 0.5;
      const ny = (py / rect.height) - 0.5;
      rotateY.set(nx * 5);
      rotateX.set(-ny * 5);
    }
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const Component = as === 'article' ? motion.article : motion.div;

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ...style,
        ...(tilt && !prefersReducedMotion
          ? { rotateX: springRotX, rotateY: springRotY, transformPerspective: 1000 }
          : undefined),
      }}
      className={`spotlight-surface ${className}`}
    >
      {children}
    </Component>
  );
}
