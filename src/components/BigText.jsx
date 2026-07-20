import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// giant counter-scrolling text strips scrubbed by scroll position
export default function BigText() {
  const root = useRef(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['4%', '-28%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-30%', '2%']);

  return (
    <div className="bigtext" ref={root} aria-hidden="true">
      <motion.div className="row" style={{ x: x1 }}>
        Automation · Artificial Intelligence · Computer Vision ·&nbsp;
      </motion.div>
      <motion.div className="row fill" style={{ x: x2 }}>
        Digitize <em>everything.</em> Deploy anywhere · Low-Code · RPA · IoT ·&nbsp;
      </motion.div>
    </div>
  );
}
