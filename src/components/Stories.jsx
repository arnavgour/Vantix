import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STORIES = [
  ['QOOT', 'HRMS', "Vantix's low-code digital transformation assisted QOOT in developing its Human Resource Management System."],
  ['CAYAN', 'HRMS', 'CAYAN created its Human Resource Management System with the assistance of Vantix low-code digital transformation.'],
  ['Galfar Al Misnad', 'Recruitment', 'Galfar Al MISNAD deployed the Recruitment Assessment Platform built on Vantix low-code digital transformation.'],
  ['Galfar Al Misnad', 'eDMS', 'An electronic Document Management System created for Galfar Al MISNAD on the Vantix platform.'],
  ['Police Department', 'Intelligent Policing', 'Vantix helped the Police department unify data from every department through integrated intelligent policing.'],
  ['Srinagar Smart City', 'Smart City', 'Services and applications integrated into one unified technological infrastructure for Srinagar Smart City.'],
  ['Indian State Police', 'Unified Policing', 'A unified system built with UP Police to improve the efficiency and effectiveness of policing.'],
  ['SEBI', 'Application Redesign', 'The SEBI application redesigned in Hindi and English — dramatically more user-friendly.'],
];

export default function Stories() {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const count = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.story-card');
      const getDist = () => track.current.scrollWidth - window.innerWidth;
      // progress fractions at which each card sits flush with the track's left padding
      const getSnapPoints = () => {
        const dist = getDist();
        const first = cards[0].offsetLeft;
        return cards.map((c) => Math.min((c.offsetLeft - first) / dist, 1));
      };

      const tween = gsap.to(track.current, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${getDist()}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (value) => gsap.utils.snap(getSnapPoints(), value),
            duration: { min: 0.2, max: 0.5 },
            ease: 'power2.inOut',
            delay: 0.1,
          },
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            if (count.current) {
              const idx = Math.round(self.progress * (cards.length - 1)) + 1;
              count.current.textContent = `${String(idx).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
            }
          },
        },
      });

      // each card fans in — rotated & dropped — and straightens as it travels
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          rotate: i % 2 ? 6 : -6,
          scale: 0.9,
          opacity: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: 'left 95%',
            end: 'left 55%',
            scrub: true,
          },
        });
      });

      // late-loading assets (Spline chunk, fonts) shift layout after mount;
      // recompute pin positions once everything has settled
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => window.removeEventListener('load', refresh);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="stories section" id="stories" ref={root}>
      <div className="wrap stories-head">
        <span className="eyebrow">Success Stories</span>
        <h2 className="h2">
          Proof, not <em>promises.</em>
        </h2>
        <p className="lead">Keep scrolling — the work speaks for itself.</p>
      </div>

      <div className="stories-track" ref={track}>
        {STORIES.map(([client, tag, text], i) => (
          <div className="story-card" key={i}>
            <div className="story-top">
              <span className="tag">{tag}</span>
              <span className="story-idx">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="client">{client}</div>
            <p>{text}</p>
            <div className="quote-mark">”</div>
          </div>
        ))}
      </div>

      <div className="wrap stories-foot">
        <span className="stories-count" ref={count}>01 / {String(STORIES.length).padStart(2, '0')}</span>
        <div className="stories-progress">
          <div className="stories-progress-fill" ref={bar} />
        </div>
      </div>
    </section>
  );
}
