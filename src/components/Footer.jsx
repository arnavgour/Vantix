import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// button that magnetically follows the cursor nearby
function MagneticButton({ children, href }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 16 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      className="btn btn-primary"
      href={href}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.a>
  );
}

const COLS = [
  {
    h: 'Platform',
    links: ['Overview', 'Business Rule Engine', 'Business Process Management', 'Content Management & Portal', 'API Connectors', 'Analytics & Dashboards', 'Mobile App Platform', 'Data Science · AI · ML · IoT'],
  },
  {
    h: 'Solutions',
    links: ['e-Governance', 'Case Management', 'Citizen Mobile App', 'Smart Locker', 'Vantix Eye', 'Recruitment Assessment', 'Human Capital Management', 'NeuraFlow', 'Financial Management', 'Sales & Marketing', 'Project Management', 'eDMS', 'Intelligence Policing', 'Inventory Solution', 'Social Media Analytics', 'Service Desk'],
  },
  {
    h: 'Resources',
    links: ['Knowledge Center', 'FAQ', 'Glossary', 'How It Works', 'Blog', 'White Papers', 'Success Story'],
  },
  {
    h: 'Company',
    links: ['About Us', 'Our Team', 'Careers', 'Contact Us', 'Send Inquiry'],
  },
];

const CERTS = [
  'CMMI-SVC-ML-5 Certified', 'ISO 15489-1:2016', 'ISO 16175-2:2011',
  'ISO 9001:2015', 'ISO 27001:2013', 'ISO/IEC 20000-1:2011',
];

export function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="orb-c" />
      <div className="wrap">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Ready to transform <br />
          <em>your enterprise?</em>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Reliable, cost-effective solutions delivered to international standards,
          best practices and benchmarks — shaped around your business.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.28 }}
        >
          <MagneticButton href="#contact">
            Send Inquiry <span className="arr">→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top">
              <span className="logo-mark">◆</span>
              Vantix
            </a>
            <p className="blurb">
              Ready-to-use enterprise-grade business solutions, built on the Vantix
              platform — easily customized, enhanced and integrated with your existing
              applications and infrastructure.
            </p>
            <div className="socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="Instagram">◎</a>
              <a href="#" aria-label="LinkedIn">in</a>
            </div>
          </div>

          {COLS.map((c) => (
            <div key={c.h}>
              <h4>{c.h}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="certs">
          {CERTS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>

        <div className="footer-bottom">
          <span>Vantix Technology Solutions LLC © 2026 All Rights Reserved.</span>
          <span>
            <a href="#">Terms of use</a>
            <a href="#">Privacy policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
