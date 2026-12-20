import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Matter from 'matter-js';
import { STORY_BUBBLES } from '../../../data/media';
import { useLanguage } from '../../../i18n/LanguageContext';
import { BrandMark } from '../../BrandMark';

export default function OurStories() {
  const { t, lang } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.25 });

  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [bubbles, setBubbles] = useState<
    { id: string; body: Matter.Body; src: string; alt: string; objectPosition: string; size: number }[]
  >([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return;
    const { Engine, World, Bodies, Mouse, MouseConstraint, Events } = Matter;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const engine = Engine.create();
    engine.gravity.y = 0;
    engine.gravity.x = 0;
    engineRef.current = engine;

    const wallOptions = { isStatic: true, render: { visible: false }, restitution: 0.5 };
    const walls = [
      Bodies.rectangle(width / 2, -50, width, 100, wallOptions),
      Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions),
      Bodies.rectangle(-50, height / 2, 100, height, wallOptions),
      Bodies.rectangle(width + 50, height / 2, 100, height, wallOptions),
    ];
    World.add(engine.world, walls);

    const bubbleData = STORY_BUBBLES.map((asset, i) => {
      const size = Math.random() * 56 + 64;
      const x = width + 200;
      const y = height / 2;
      const body = Bodies.circle(x, y, size / 2, {
        restitution: 1.02,
        friction: 0.0,
        frictionAir: 0.003,
        density: 0.04,
        render: { visible: false },
      });
      return { id: `${asset.id}-${i}`, body, src: asset.src, alt: asset.alt, objectPosition: asset.objectPosition, size };
    });

    setBubbles(bubbleData);

    const mouse = Mouse.create(sceneRef.current);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.2, render: { visible: false } },
    });
    World.add(engine.world, mouseConstraint);

    Events.on(engine, 'beforeUpdate', () => {
      bubbleData.forEach((b) => {
        const body = b.body;
        if (mouseConstraint.body === body) return;
        if (Math.random() < 0.02) {
          Matter.Body.applyForce(body, body.position, {
            x: (Math.random() - 0.5) * 0.0004 * body.mass,
            y: (Math.random() - 0.5) * 0.0004 * body.mass,
          });
        }
      });
    });

    let animationFrameId: number;
    const run = () => {
      Engine.update(engine, 1000 / 60);
      bubbleData.forEach((b, i) => {
        const node = bubbleRefs.current[i];
        if (node) {
          node.style.transform = `translate(-50%, -50%) translate(${b.body.position.x}px, ${b.body.position.y}px) rotate(${b.body.angle}rad)`;
        }
      });
      animationFrameId = requestAnimationFrame(run);
    };
    run();

    return () => {
      cancelAnimationFrame(animationFrameId);
      Engine.clear(engine);
    };
  }, []);

  const hasSpawned = useRef(false);
  const spawnIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isInView && engineRef.current) {
      hasSpawned.current = false;
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
      Matter.World.remove(engineRef.current.world, bubbles.map((b) => b.body));
    } else if (isInView && engineRef.current && bubbles.length > 0 && !hasSpawned.current) {
      hasSpawned.current = true;
      let index = 0;
      spawnIntervalRef.current = setInterval(() => {
        if (index >= bubbles.length) {
          if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
          return;
        }
        const body = bubbles[index].body;
        Matter.Body.setVelocity(body, { x: 0, y: 0 });
        Matter.Body.setAngularVelocity(body, 0);
        Matter.Body.setPosition(body, {
          x: window.innerWidth + 50,
          y: window.innerHeight * 0.5 + (Math.random() * 380 - 190),
        });
        Matter.World.add(engineRef.current!.world, body);
        Matter.Body.applyForce(body, body.position, {
          x: -(0.04 + Math.random() * 0.055) * body.mass,
          y: (Math.random() - 0.5) * 0.055 * body.mass,
        });
        index++;
      }, 145);
    }
    return () => {
      if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    };
  }, [isInView, bubbles]);

  const isKa = lang === 'ka';

  return (
    <section
      ref={sectionRef}
      className="font-studio"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#000001',
        overflow: 'hidden',
        color: '#FFFEFF',
      }}
    >
      {/* Matter.js glossy glass photo bubbles (image/poster-only for zero video decoder lag) */}
      <div ref={sceneRef} style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
        {bubbles.map((b, i) => (
          <div
            key={b.id}
            ref={(el) => {
              bubbleRefs.current[i] = el;
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: b.size,
              height: b.size,
              borderRadius: '50%',
              overflow: 'hidden',
              boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
              cursor: 'grab',
              backgroundColor: '#111',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 45%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 60%)',
                boxShadow:
                  'inset 0 0 15px rgba(255,255,255,0.28), inset -10px -20px 30px rgba(0,0,0,0.32)',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />
            <img
              src={b.src}
              alt={b.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: b.objectPosition,
                transform: 'scale(1.08)',
                pointerEvents: 'none',
                display: 'block',
              }}
            />
          </div>
        ))}
      </div>

      {/* Foreground Content */}
      <div
        style={{
          position: 'relative',
          minHeight: '100vh',
          zIndex: 10,
          padding: 'clamp(28px, 5vw, 64px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          gap: '48px',
        }}
      >
        {/* Top Left Title */}
        <motion.h2
          key={`stories-top-${lang}`}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="dim-text-safe"
          style={{
            fontSize: isKa ? 'clamp(36px, 6.2vw, 96px)' : 'clamp(44px, 7.6vw, 122px)',
            fontWeight: 400,
            lineHeight: isKa ? 1.22 : 1.05,
            margin: 0,
            letterSpacing: isKa ? '-0.015em' : '-0.03em',
            maxWidth: '92vw',
          }}
        >
          {t.stories.topLine}
        </motion.h2>

        {/* Bottom Split */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '32px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
            style={{ maxWidth: '490px' }}
          >
            <p
              style={{
                fontSize: isKa ? '15px' : '16px',
                lineHeight: isKa ? 1.62 : 1.6,
                color: 'rgba(255, 255, 255, 0.84)',
                margin: '0 0 18px 0',
                pointerEvents: 'auto',
              }}
            >
              {t.stories.paragraph1}
            </p>
            <p
              style={{
                fontSize: isKa ? '15px' : '16px',
                lineHeight: isKa ? 1.62 : 1.6,
                color: 'rgba(255, 255, 255, 0.84)',
                margin: 0,
                pointerEvents: 'auto',
              }}
            >
              {t.stories.paragraph2}
            </p>
          </motion.div>

          {/* Bottom Right Gradient Heading with safe descender padding */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', maxWidth: '100%' }}>
            <motion.span
              key={`stories-b1-${lang}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
              className="dim-text-safe"
              style={{
                fontSize: isKa ? 'clamp(28px, 4.4vw, 68px)' : 'clamp(36px, 5.6vw, 84px)',
                fontWeight: 400,
                lineHeight: isKa ? 1.24 : 1.0,
                margin: isKa ? '0 0 4px 0' : '0 0 -4px 0',
                paddingRight: '8px',
                textAlign: 'right',
              }}
            >
              {t.stories.bottomLine1}
            </motion.span>
            <motion.span
              key={`stories-b2-${lang}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.5, ease: 'easeOut' }}
              style={{
                fontSize: isKa ? 'clamp(42px, 6.8vw, 112px)' : 'clamp(56px, 9.2vw, 148px)',
                fontWeight: 400,
                lineHeight: isKa ? 1.22 : 1.02,
                paddingBottom: '0.18em',
                paddingTop: '0.06em',
                margin: 0,
                letterSpacing: isKa ? '-0.02em' : '-0.04em',
                textAlign: 'right',
                background: 'linear-gradient(180deg, #FFFEFF 28%, rgba(255, 255, 255, 0.2) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {t.stories.bottomLine2}
            </motion.span>
          </div>
        </div>
      </div>

      {/* Center DIM Studio Mark */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 20,
          x: mousePosition.x * 1.6,
          y: mousePosition.y * 1.6,
          pointerEvents: 'none',
        }}
      >
        <BrandMark size="lg" />
      </motion.div>
    </section>
  );
}
