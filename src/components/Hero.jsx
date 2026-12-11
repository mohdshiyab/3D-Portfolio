import React, { useLayoutEffect, useRef } from 'react';
import { ArrowDown, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO, HERO_DATA } from '../data/portfolioData';
import './hero.css';

gsap.registerPlugin(ScrollTrigger);

// Condensed vector paths for SHIYAB (cap height 160) with individual wave wrappers
const SHIYAB_GLYPHS = [
  [
    99,
    'M97 54H60V36Q60 26 50 26Q40 26 40 36V43Q40 50 53 58L77 73Q98 86 98 108V121Q98 160 50 160Q1 160 1 120V105H39V124Q39 134 50 134Q60 134 60 124V117Q60 109 49 102L23 85Q2 72 2 51V39Q2 0 50 0Q97 0 97 38Z',
  ],
  [101, 'M1 2H40V64H61V2H100V158H61V94H40V158H1Z'],
  [40, 'M1 2H39V158H1Z'],
  [106, 'M0 2H42L53 60L65 2H106L73 99V158H33V99Z'],
  [111, 'M0 158L25 2H86L111 158H70L67 132H44L41 158ZM47 104H64L55.5 30Z'],
  [
    100,
    'M1 2H56Q97 2 97 36V52Q97 71 79 77Q99 83 99 104V123Q99 158 58 158H1ZM40 29V65H47Q58 65 58 54V40Q58 29 47 29ZM40 92V131H48Q59 131 59 120V103Q59 92 48 92Z',
  ],
];

export default function Hero() {
  const heroRef = useRef(null);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useLayoutEffect(() => {
    const el = heroRef.current;
    if (!el || typeof window === 'undefined') return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(el);
      const blocks = q('.hero-glyph');
      const face = q('.hero-face');
      const cover = q('.hero-cover')[0];

      // Subtle, fast entrance so hero headline & portrait render immediately without LCP occlusion
      const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
      intro
        .from(q('.hero-glyph svg'), {
          yPercent: 28,
          opacity: 0.25,
          duration: 0.65,
          stagger: 0.04,
          clearProps: 'transform,opacity',
        })
        .from(
          q('.hero-face img'),
          {
            y: 22,
            scale: 1.04,
            opacity: 0.3,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          0.06
        )
        .from(
          q('.hero-intro-copy > *, .hero-loc, .hero-dial'),
          {
            y: 18,
            opacity: 0.1,
            duration: 0.55,
            stagger: 0.05,
            clearProps: 'transform,opacity',
          },
          0.12
        );

      // Fine-pointer magnetic wave on SHIYAB letters & portrait parallax (desktop mouse only)
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      let moveHandler = null;
      let resetHandler = null;

      if (isFinePointer && cover) {
        const followX = gsap.quickTo(face, 'x', { duration: 0.65, ease: 'power3.out' });
        const followY = gsap.quickTo(face, 'y', { duration: 0.65, ease: 'power3.out' });
        const wave = blocks.map((block) =>
          gsap.quickTo(block.firstChild, 'y', { duration: 0.45, ease: 'power2.out' })
        );

        moveHandler = (e) => {
          if (e.pointerType !== 'mouse') return;
          const x = e.clientX / window.innerWidth;
          const y = e.clientY / window.innerHeight;
          followX(x * 26);
          followY((y - 0.5) * 26);
          wave.forEach((to, i) => {
            const lift =
              -Math.max(0, 1 - Math.abs((i + 0.5) / 6 - x) * 5) *
              Math.max(0, 1 - Math.abs(y - 0.35) * 3) *
              20;
            to(lift);
          });
        };

        resetHandler = () => {
          followX(0);
          followY(0);
          wave.forEach((to) => to(0));
        };

        cover.addEventListener('pointermove', moveHandler);
        cover.addEventListener('pointerleave', resetHandler);
      }

      // Reversible diagonal red wipe ScrollTrigger sequence
      const actionLink = el.querySelector('.hero-intro-copy a');
      const syncInert = (self) => {
        if (actionLink) {
          actionLink.inert = self.progress > 0.28;
        }
      };

      const scene = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: syncInert,
          invalidateOnRefresh: true,
        },
      });

      scene
        .to(
          q('.hero-intro-copy, .hero-loc, .hero-dial'),
          { xPercent: -14, autoAlpha: 0, duration: 0.29 },
          0
        )
        .to(
          blocks,
          {
            yPercent: (i) => (i % 2 ? -120 : 120),
            rotation: (i) => (i % 2 ? -10 : 10),
            stagger: 0.035,
            duration: 0.46,
          },
          0
        )
        .to(face, { scale: 1.24, xPercent: 14, duration: 0.55 }, 0)
        .to(face, { opacity: 0, duration: 0.22 }, 0.19)
        .to(q('.hero-ambient'), { opacity: 0, duration: 0.25 }, 0.1)
        .fromTo(
          q('.hero-red-scene'),
          { clipPath: 'polygon(0 108%,100% 108%,100% 108%,0 108%)' },
          { clipPath: 'polygon(0 -60%,100% 0%,100% 100%,0 100%)', duration: 0.52 },
          0.13
        )
        .from(
          q('.hero-second-photo'),
          {
            xPercent: -80,
            scale: 1.15,
            rotation: -6,
            duration: 0.5,
            ease: 'power2.out',
          },
          0.42
        )
        .from(
          q('.hero-manifest span'),
          {
            yPercent: 175,
            opacity: 0,
            rotation: 7,
            stagger: 0.072,
            duration: 0.32,
            ease: 'power2.out',
          },
          0.52
        )
        .from(q('.hero-red-scene small'), { opacity: 0, y: 45, duration: 0.22 }, 0.78)
        .to(q('.hero-burst'), { rotation: 180, duration: 1 }, 0);

      return () => {
        if (actionLink) actionLink.inert = false;
        if (cover && moveHandler && resetHandler) {
          cover.removeEventListener('pointermove', moveHandler);
          cover.removeEventListener('pointerleave', resetHandler);
        }
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="hero-sequence">
      <div className="hero-cover">
        <div className="hero-ambient" aria-hidden="true" />

        <div className="hero-nameprint" aria-hidden="true">
          {SHIYAB_GLYPHS.map(([width, pathData], i) => (
            <span
              className="hero-glyph"
              key={i}
              style={{ flex: width }}
            >
              <i>
                <svg viewBox={`0 0 ${width} 160`} preserveAspectRatio="none">
                  <path d={pathData} fill="currentColor" fillRule="evenodd" />
                </svg>
              </i>
            </span>
          ))}
        </div>

        <div className="hero-face">
          <img
            src={HERO_DATA.portrait}
            alt={PERSONAL_INFO.name}
            decoding="async"
          />
        </div>

        <div className="hero-intro-copy">
          <div className="hero-eyebrow">{PERSONAL_INFO.name}</div>
          <h1>
            {HERO_DATA.headline.line1} {HERO_DATA.headline.line2Prefix}
            <span>{HERO_DATA.headline.line2Highlight}.</span>
          </h1>
          <p>
            Full-stack developer building modern web, mobile &amp; AI applications with clean design and real-world impact.
          </p>
          <a
            className="hero-under"
            href="#projects"
            onClick={(e) => handleScrollTo(e, 'projects')}
          >
            <span>View My Work</span>
            <ArrowDown size={18} />
          </a>
        </div>

        <div className="hero-loc">
          <MapPin size={15} aria-hidden="true" />
          <span>Bengaluru, IN</span>
        </div>

        <a
          className="hero-dial"
          href="#featured-project"
          onClick={(e) => handleScrollTo(e, 'featured-project')}
          aria-label="Scroll to Featured Work"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <path
                id="hero-scroll-arc"
                d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"
              />
            </defs>
            <text>
              <textPath href="#hero-scroll-arc" textLength="231">
                SCROLL TO EXPLORE ✳ SCROLL TO EXPLORE ✳{' '}
              </textPath>
            </text>
          </svg>
          <ArrowDown aria-hidden="true" />
        </a>

        <div className="hero-red-scene" aria-hidden="true">
          <div className="hero-burst">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} style={{ transform: `rotate(${i * 15}deg)` }} />
            ))}
          </div>
          <img
            className="hero-second-photo"
            src={HERO_DATA.skillsPhoto}
            alt=""
            decoding="async"
          />
          <div className="hero-manifest">
            {['Design.', 'Develop.', 'Test.'].map((word, idx) => (
              <div key={word} className={idx === 1 ? 'hero-manifest-highlight' : undefined}>
                <span>{word}</span>
              </div>
            ))}
            <small>From first sketch to working software.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
