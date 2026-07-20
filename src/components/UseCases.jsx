import { motion } from 'framer-motion';

const CASES = [
  ['Case Management', 'Bug tracking with a complete view of every issue, so case managers can review and act in seconds.'],
  ['Face Detection', 'Intruder detection with face recognition — bring video analysis to any home CCTV system.'],
  ['Predictive Maintenance', 'Machine learning that cuts the production-delay costs plaguing asset-heavy industries like manufacturing.'],
  ['Number Plate Detection', 'License plate recognition tuned to locally specific plates, deployed in applications around the world.'],
];

export default function UseCases() {
  return (
    <section className="section" id="usecases">
      <div className="wrap">
        <span className="eyebrow">Use Cases &amp; POCs</span>
        <h2 className="h2">
          From idea to <em>working proof.</em>
        </h2>

        <div className="uc-list">
          {CASES.map(([title, desc], i) => (
            <motion.div
              key={title}
              className="uc-row"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="go">→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
