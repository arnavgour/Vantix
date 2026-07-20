import { motion } from 'framer-motion';

const FEATURES = [
  {
    n: '01',
    t: 'Business Process Management',
    d: 'A methodical approach to identifying, designing, executing, and documenting processes — end to end.',
  },
  {
    n: '02',
    t: 'CMS & Portal',
    d: 'Design fully custom templates and citizen-facing portals without touching a line of code.',
  },
  {
    n: '03',
    t: 'Analytics & BI',
    d: 'Analytics and dashboards that turn raw operational data into decisions you can see.',
  },
  {
    n: '04',
    t: 'API Connector',
    d: 'Integrate multiple data sources into a single unified platform through composable connectors.',
  },
  {
    n: '05',
    t: 'Mobile App Platform',
    d: 'Every workflow, every dashboard, every approval — accessible from any device, anywhere.',
  },
];

export default function Platform() {
  return (
    <section className="section platform" id="platform">
      <div className="wrap platform-grid">
        <div className="platform-sticky">
          <span className="eyebrow">The Vantix Platform</span>
          <h2 className="h2">
            One low-code platform. <em>Every capability.</em>
          </h2>
          <p className="lead">
            Ready-to-use, enterprise-grade business solutions built on the Vantix
            platform — easily customized, enhanced, and integrated with your
            existing applications and infrastructure.
          </p>
          <div style={{ marginTop: 34 }}>
            <a className="btn btn-ghost" href="#solutions">
              About Vantix Platform <span className="arr">→</span>
            </a>
          </div>
        </div>

        <div>
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.n}
              className="feature-card"
              initial={{ opacity: 0, y: 60, x: i % 2 ? 24 : -24 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.015 }}
            >
              <div className="bar" />
              <span className="idx">{f.n}</span>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
