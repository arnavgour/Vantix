import { Suspense, lazy, useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Spline = lazy(() => import('@splinetool/react-spline'));

gsap.registerPlugin(ScrollTrigger);

const CHIPS = [
  { label: 'Robotic Process Automation', top: '6%', left: '-4%' },
  { label: 'Artificial Intelligence', top: '22%', right: '-2%' },
  { label: 'Computer Vision', bottom: '26%', left: '-8%' },
  { label: 'Low-Code', bottom: '8%', right: '6%' },
];

function Counter({ to, suffix, label }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: to,
      duration: 2,
      ease: 'power3.out',
      delay: 1.1,
      onUpdate: () => {
        el.textContent = Math.round(obj.v) + suffix;
      },
    });
    return () => tween.kill();
  }, [to, suffix]);
  return (
    <div className="stat">
      <div className="num" ref={ref}>0{suffix}</div>
      <div className="lbl">{label}</div>
    </div>
  );
}

export default function Hero() {
  const root = useRef(null);
  const stage = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero h1 .line > span', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.35,
      });
      gsap.from('.hero-badge, .hero .lead, .hero-ctas', {
        opacity: 0,
        y: 26,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.7,
      });
      gsap.from('.hero-stage', {
        opacity: 0,
        scale: 0.92,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.5,
      });

      // scroll: text drifts up, 3D stage sinks + shrinks, orbs parallax.
      // Lenis already smooths the scroll, so scrubs follow it raw — no lag stacking
      const heroScrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-copy', { yPercent: -14, opacity: 0.25, scrollTrigger: heroScrub });
      gsap.to('.hero-stage', { yPercent: 12, scale: 0.94, rotate: -2, scrollTrigger: { ...heroScrub } });
      gsap.to('.orb-1', { yPercent: 40, scrollTrigger: { ...heroScrub } });
      gsap.to('.orb-2', { yPercent: -35, scrollTrigger: { ...heroScrub } });

      // quickTo: one reusable tween per property instead of a new tween per mousemove
      const orb3x = gsap.quickTo('.orb-3', 'x', { duration: 1.2, ease: 'power2.out' });
      const orb3y = gsap.quickTo('.orb-3', 'y', { duration: 1.2, ease: 'power2.out' });
      const orb1x = gsap.quickTo('.orb-1', 'x', { duration: 1.4, ease: 'power2.out' });
      // Spline's mouse-look only sees events on its own canvas, so re-emit the
      // cursor position onto it, remapped so the viewport spans the canvas rect —
      // the head then tracks the mouse across the whole hero, not just the robot
      let heroInView = true;
      const forwardToSpline = (e) => {
        if (!heroInView) return;
        const canvas = root.current?.querySelector('.spline-box canvas');
        if (!canvas || e.target === canvas) return;
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const clientX = rect.left + (e.clientX / window.innerWidth) * rect.width;
        const clientY = rect.top + (e.clientY / window.innerHeight) * rect.height;
        const opts = { clientX, clientY, bubbles: true, pointerId: 1, pointerType: 'mouse' };
        canvas.dispatchEvent(new PointerEvent('pointermove', opts));
        canvas.dispatchEvent(new MouseEvent('mousemove', opts));
      };

      const onMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        orb3x(x * 40);
        orb3y(y * 30);
        orb1x(x * -24);
        forwardToSpline(e);
      };
      window.addEventListener('mousemove', onMove, { passive: true });

      // the Spline canvas keeps compositing even off-screen — hide it once the
      // hero is scrolled past so the rest of the page scrolls at full frame rate
      const io = new IntersectionObserver(([entry]) => {
        heroInView = entry.isIntersecting;
        const box = root.current?.querySelector('.spline-box');
        if (box) box.style.visibility = entry.isIntersecting ? 'visible' : 'hidden';
      });
      io.observe(root.current);

      return () => {
        window.removeEventListener('mousemove', onMove);
        io.disconnect();
      };
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-bg">
        <div className="grid-lines" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="wrap hero-cols">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="dot" />
            Trusted across Government, Public &amp; Private sectors for 20+ years
          </div>

          <h1>
            <span className="line"><span>Your Success Partner</span></span>
            <span className="line"><span>in the <em>Digital Era</em></span></span>
          </h1>

          <p className="lead">
            Vantix's low-code digital transformation platform turns your end-to-end
            digitization vision into reality — powered by robotic process automation,
            artificial intelligence, and computer vision.
          </p>

          <div className="hero-ctas">
            <a className="btn btn-primary" href="#platform">
              Explore the Platform <span className="arr">→</span>
            </a>
            <a className="btn btn-ghost" href="#stories">See Success Stories</a>
          </div>

          <div className="hero-stats">
            <Counter to={20} suffix="+" label="Years of delivery" />
            <Counter to={16} suffix="+" label="Enterprise solutions" />
            <Counter to={3} suffix="" label="Sectors served" />
            <Counter to={6} suffix="" label="Certifications" />
          </div>
        </div>

        <div className="hero-stage" ref={stage}>
          <div className="spline-box">
            <Suspense
              fallback={
                <div className="spline-loader">
                  <div>
                    <div className="ring" />
                    Loading 3D
                  </div>
                </div>
              }
            >
              <Spline scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" />
            </Suspense>
          </div>

          {CHIPS.map((c, i) => (
            <motion.div
              key={c.label}
              className="chip"
              style={{ top: c.top, left: c.left, right: c.right, bottom: c.bottom }}
              drag
              dragConstraints={stage}
              dragElastic={0.18}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
              whileDrag={{ scale: 1.12, zIndex: 20 }}
              whileHover={{ scale: 1.06 }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="cdot" />
              {c.label}
            </motion.div>
          ))}
          <span className="drag-hint">Drag the chips ↺</span>
        </div>
      </div>

      <div className="scroll-hint">Scroll</div>
    </section>
  );
}
