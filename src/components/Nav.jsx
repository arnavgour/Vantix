import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  IconAbc,
  IconArrowRight,
  IconBook2,
  IconBriefcase,
  IconBrowser,
  IconBuildingBank,
  IconBuildingFactory2,
  IconChartBar,
  IconChevronDown,
  IconCoins,
  IconCpu,
  IconDeviceMobile,
  IconEye,
  IconFileText,
  IconHelp,
  IconInfoCircle,
  IconLayoutDashboard,
  IconMail,
  IconMoon,
  IconNews,
  IconPlugConnected,
  IconRobot,
  IconRoute,
  IconSettings,
  IconShieldCheck,
  IconSitemap,
  IconSparkles,
  IconSun,
  IconUserSearch,
  IconUsers,
  IconUsersGroup,
} from '@tabler/icons-react';

const MENUS = [
  {
    label: 'Platform',
    items: [
      ['Overview', 'The Vantix low-code platform', IconLayoutDashboard],
      ['Business Rule Engine', 'Codify decisions, not code', IconSitemap],
      ['Business Process Management', 'Design & execute processes', IconRoute],
      ['Content Management & Portal', 'Custom template portals', IconBrowser],
      ['API Connectors', 'Unify every data source', IconPlugConnected],
      ['Analytics & Dashboards', 'Visualize what matters', IconChartBar],
      ['Mobile App Platform', 'Enterprise apps, anywhere', IconDeviceMobile],
    ],
  },
  {
    label: 'Solutions',
    items: [
      ['e-Governance', 'Government-to-citizen platforms', IconBuildingBank],
      ['Vantix Eye', 'Mobile surveillance & security', IconEye],
      ['Recruitment Assessment', 'Find & develop talent', IconUserSearch],
      ['Financial Management', 'Error-free tax & payroll', IconCoins],
      ['Human Capital Management', 'Workforce productivity', IconUsersGroup],
      ['Intelligent Policing', 'Pattern detection at scale', IconShieldCheck],
    ],
  },
  {
    label: 'AI Platform',
    items: [
      ['AI Agent Studio', 'Build autonomous agents', IconRobot],
      ['AI Automation', 'RPA meets intelligence', IconSparkles],
      ['Smart Machines', 'Computer vision & IoT', IconCpu],
      ['Industry Automation', 'End-to-end digitization', IconBuildingFactory2],
    ],
  },
  {
    label: 'Resources',
    items: [
      ['Knowledge Center', 'Guides & documentation', IconBook2],
      ['Blog', 'Insights from the field', IconNews],
      ['White Papers', 'Deep research', IconFileText],
      ['FAQ', 'Quick answers', IconHelp],
      ['Glossary', 'Speak the language', IconAbc],
      ['How It Works', 'Under the hood', IconSettings],
    ],
  },
  {
    label: 'Company',
    items: [
      ['About Us', '20+ years of delivery', IconInfoCircle],
      ['Our Team', 'The people behind Vantix', IconUsers],
      ['Careers', 'Build with us', IconBriefcase],
      ['Contact Us', 'Start a conversation', IconMail],
    ],
  },
  { label: 'Consulting', items: null },
];

export default function Nav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sub, setSub] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock page scroll behind the mobile menu; close it if the viewport grows past the breakpoint
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', mobileOpen);
    const onResize = () => { if (window.innerWidth > 1080) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => { setMobileOpen(false); setSub(null); };

  return (
    <motion.header
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
    >
      <div className="wrap nav-inner">
        <a className="logo" href="#top">
          <span className="logo-mark">◆</span>
          Vantix
        </a>

        <nav className="nav-links" onMouseLeave={() => setOpen(null)}>
          {MENUS.map((m) => (
            <div
              key={m.label}
              className={`nav-item ${open === m.label ? 'open' : ''}`}
              onMouseEnter={() => setOpen(m.items ? m.label : null)}
            >
              <button className="nav-link" type="button">
                {m.label}
                {m.items && <IconChevronDown className="chev" size={13} stroke={2.2} />}
              </button>
              <AnimatePresence>
                {m.items && open === m.label && (
                  <motion.div
                    className="dropdown"
                    initial={{ opacity: 0, y: 10, scale: 0.97, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, scale: 1, x: '-50%' }}
                    exit={{ opacity: 0, y: 8, scale: 0.97, x: '-50%' }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {m.items.map(([title, subTxt, Icon]) => (
                      <a key={title} href="#">
                        <span className="dd-icon"><Icon size={18} stroke={1.7} /></span>
                        <span className="dd-copy">
                          {title}
                          <span>{subTxt}</span>
                        </span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="nav-cta">
          <button
            className="theme-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title="Toggle light / dark"
          >
            {theme === 'light' ? <IconMoon size={17} stroke={1.8} /> : <IconSun size={17} stroke={1.8} />}
          </button>
          <a className="btn btn-ghost" href="#contact">Send Inquiry</a>
          <a className="btn btn-primary" href="#platform">
            Get Started <span className="arr"><IconArrowRight size={16} stroke={2.2} /></span>
          </a>
          <button
            className={`nav-burger ${mobileOpen ? 'on' : ''}`}
            type="button"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {MENUS.map((m) =>
              m.items ? (
                <div key={m.label} className={`mm-group ${sub === m.label ? 'open' : ''}`}>
                  <button
                    className="mm-head"
                    type="button"
                    onClick={() => setSub(sub === m.label ? null : m.label)}
                  >
                    {m.label}
                    <IconChevronDown className="chev" size={15} stroke={2} />
                  </button>
                  <div className="mm-items">
                    <div className="mm-items-in">
                      {m.items.map(([title, subTxt, Icon]) => (
                        <a key={title} href="#" onClick={closeMobile}>
                          <span className="dd-icon"><Icon size={17} stroke={1.7} /></span>
                          <span className="dd-copy">
                            {title}
                            <span>{subTxt}</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a key={m.label} className="mm-link" href="#" onClick={closeMobile}>
                  {m.label}
                </a>
              )
            )}
            <div className="mm-ctas">
              <a className="btn btn-ghost" href="#contact" onClick={closeMobile}>Send Inquiry</a>
              <a className="btn btn-primary" href="#platform" onClick={closeMobile}>
                Get Started <span className="arr"><IconArrowRight size={16} stroke={2.2} /></span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
