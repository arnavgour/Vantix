import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion';

const NAMES = [
  'QOOT', 'CAYAN', 'Galfar Al Misnad', 'Srinagar Smart City', 'SEBI',
  'Indian State Police', 'Oracle Partner', 'Microsoft Partner', 'HP Enterprise Partner',
];

// marquee whose speed and direction react to scroll velocity
export default function Marquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-4, 0, 4]);
  const dir = useRef(1);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((t, delta) => {
    let moveBy = dir.current * -2.2 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) dir.current = -1;
    else if (vf > 0) dir.current = 1;
    moveBy += moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  const row = [...NAMES, ...NAMES];
  return (
    <div className="marquee-band" aria-hidden="true">
      <motion.div className="marquee-track" style={{ x }}>
        {row.map((n, i) => (
          <span key={i}>{n}</span>
        ))}
      </motion.div>
    </div>
  );
}
