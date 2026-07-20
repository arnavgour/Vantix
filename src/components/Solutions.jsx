import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  IconArrowUpRight,
  IconBuildingBank,
  IconChartHistogram,
  IconChevronRight,
  IconCoins,
  IconDeviceMobile,
  IconEye,
  IconFileText,
  IconHeadset,
  IconLayoutGrid,
  IconMessageCircle,
  IconRocket,
  IconShieldCheck,
  IconTargetArrow,
  IconTrendingUp,
  IconUsers,
  IconUsersGroup,
  IconWorld,
} from '@tabler/icons-react';

const GROUPS = [
  {
    accent: '#2f7ff0',
    Badge: IconWorld,
    kicker: 'Public Sector',
    title: 'Govern & Serve',
    blurb: 'Connect institutions to the people they serve — securely, at national scale.',
    items: [
      { Icon: IconBuildingBank, title: 'e-Governance', desc: 'Communication between government and citizens, proven at national scale.' },
      { Icon: IconDeviceMobile, title: 'Citizen Mobile App', desc: 'Distraction-free, secure communication for citizens and employees.' },
      { Icon: IconShieldCheck, title: 'Intelligent Policing', desc: 'Synthesize large volumes of data and detect the patterns that matter.' },
    ],
  },
  {
    accent: '#06b98e',
    Badge: IconUsersGroup,
    kicker: 'Workforce',
    title: 'People & Talent',
    blurb: 'Find the right people, grow them well, and support them around the clock.',
    items: [
      { Icon: IconTargetArrow, title: 'Recruitment Assessment', desc: 'Identify and develop the right talent while elevating hiring.' },
      { Icon: IconUsers, title: 'Human Capital Management', desc: 'Hire and manage workforces effectively, increase productivity.' },
      { Icon: IconHeadset, title: 'Service Desk', desc: 'A single point of contact between end user and agent — always on.' },
    ],
  },
  {
    accent: '#7a5cff',
    Badge: IconLayoutGrid,
    kicker: 'Operations',
    title: 'Run the Business',
    blurb: 'Money, projects, and paperwork — handled with zero-error discipline.',
    items: [
      { Icon: IconCoins, title: 'Financial Management', desc: 'Error-free tax and payroll with a complete record of everything.' },
      { Icon: IconChartHistogram, title: 'Project Management', desc: 'Plan and manage projects across every business unit.' },
      { Icon: IconFileText, title: 'electronic Document Management', desc: 'Simple deployment within a standards-based architecture.' },
    ],
  },
  {
    accent: '#e8538f',
    Badge: IconRocket,
    kicker: 'Growth',
    title: 'Grow & Understand',
    blurb: 'See what the market feels, watch what matters, and turn both into revenue.',
    items: [
      { Icon: IconTrendingUp, title: 'Sales & Marketing', desc: 'Lead generation and revenue with critical pipeline features.' },
      { Icon: IconMessageCircle, title: 'Social Media Analytics', desc: 'Sentiment analysis and data trends users can act on.' },
      { Icon: IconEye, title: 'Vantix Eye', desc: 'Mobile surveillance designed to detect any intruder.' },
    ],
  },
];

export default function Solutions() {
  const [active, setActive] = useState(0);
  const g = GROUPS[active];

  return (
    <section className="section" id="solutions">
      <div className="wrap">
        <span className="eyebrow">Solutions</span>
        <h2 className="h2">
          Enterprise-grade, <em>ready to deploy.</em>
        </h2>
        <p className="lead">
          Twelve battle-tested solutions in four families — pick one to explore.
        </p>

        <div className="switcher" style={{ '--accent': g.accent }}>
          <div className="switch-menu" role="tablist" aria-label="Solution families">
            {GROUPS.map((grp, i) => {
              const on = i === active;
              return (
                <button
                  key={grp.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`switch-row ${on ? 'on' : ''}`}
                  style={{ '--accent': grp.accent }}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  {on && (
                    <motion.span
                      className="switch-pill"
                      layoutId="switch-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    />
                  )}
                  <span className="sr-badge"><grp.Badge size={21} stroke={1.7} /></span>
                  <span className="sr-copy">
                    <em>{grp.kicker}</em>
                    <strong>{grp.title}</strong>
                  </span>
                  <IconChevronRight className="sr-chev" size={18} stroke={2} />
                </button>
              );
            })}
          </div>

          <div className="switch-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="panel-inner"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="panel-head">
                  <span className="panel-kicker">{g.kicker}</span>
                  <h3>{g.title}</h3>
                  <p>{g.blurb}</p>
                </div>

                <div className="panel-list">
                  {g.items.map((s, j) => (
                    <motion.a
                      className="panel-item"
                      href="#contact"
                      key={s.title}
                      initial={{ opacity: 0, x: 22 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + j * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="pi-icon"><s.Icon size={20} stroke={1.7} /></span>
                      <span className="pi-copy">
                        <strong>{s.title}</strong>
                        <em>{s.desc}</em>
                      </span>
                      <IconArrowUpRight className="pi-go" size={17} stroke={2} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
