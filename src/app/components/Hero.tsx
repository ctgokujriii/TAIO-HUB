'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react';
import { districts } from './cityData';

const CityScene = dynamic(() => import('./CityScene'), { ssr: false });

const STOPS = districts.length; // plus the overview at 0

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stop = useRef(0);
  const [active, setActive] = useState(-1);
  // building mode: the building we are inside, and the floor in view. -1 means city mode.
  const [building, setBuilding] = useState(-1);
  const [floor, setFloor] = useState(0);
  const floorPos = useRef(0);
  const layerRef = useRef<HTMLDivElement>(null);
  const startFloor = useRef(0);
  const buildingRef = useRef(-1);
  buildingRef.current = building;

  const enter = (i: number, f = 0) => {
    startFloor.current = Math.max(0, f);
    floorPos.current = startFloor.current;
    setFloor(startFloor.current);
    setBuilding(i);
  };
  const leave = () => setBuilding(-1);

  // inside a building the page itself stops scrolling; a layer on top scrolls floor by floor
  useEffect(() => {
    if (building < 0) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => e.key === 'Escape' && leave();
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  }, [building]);

  const onLayerScroll = () => {
    const el = layerRef.current;
    if (!el || building < 0) return;
    const pos = Math.min(districts[building].floors.length - 1, Math.max(0, el.scrollTop / el.clientHeight));
    floorPos.current = pos;
    setFloor(Math.round(pos));
  };
  const toFloor = (fi: number) => {
    const el = layerRef.current;
    if (el) el.scrollTo({ top: fi * el.clientHeight, behavior: 'smooth' });
  };

  // Scrolling through this tall section moves the camera from the overview to each district.
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || buildingRef.current >= 0) return;
      const range = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range));
      stop.current = p * STOPS;
      setActive(Math.round(stop.current) - 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // tapping a building in the city takes you inside it
  const select = (i: number, f: number) => enter(i, f);

  // sideways scroll and swipe do the same as vertical: step to the next or previous building (city
  // mode) or floor (building mode)
  const stepRef = useRef<(dir: number) => void>(() => {});
  stepRef.current = (dir) => {
    if (building >= 0) {
      toFloor(Math.min(districts[building].floors.length - 1, Math.max(0, Math.round(floorPos.current) + dir)));
    } else {
      goTo(Math.min(STOPS - 1, Math.max(-1, active + dir)));
    }
  };
  useEffect(() => {
    let lastWheel = 0;
    let tx = 0;
    let ty = 0;
    const inHero = () => {
      if (buildingRef.current >= 0) return true;
      const r = sectionRef.current?.getBoundingClientRect();
      return !!r && r.top <= window.innerHeight * 0.5 && r.bottom >= window.innerHeight * 0.5;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < 12 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2 || !inHero()) return;
      e.preventDefault();
      const now = performance.now();
      // one step per gesture: a trackpad flick keeps sending events while it coasts
      if (now - lastWheel > 160) stepRef.current(e.deltaX > 0 ? 1 : -1);
      lastWheel = now;
    };
    const onStart = (e: TouchEvent) => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - tx;
      const dy = t.clientY - ty;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && inHero()) stepRef.current(dx < 0 ? 1 : -1);
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, []);

  const goTo = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 1) / STOPS) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative -mt-20" style={{ height: `${(STOPS + 1) * 100}svh` }}>
      <div className="hero-city sticky top-0 h-[100svh] overflow-hidden">
        <CityScene
          stop={stop}
          active={building >= 0 ? building : active}
          floor={building >= 0 ? floor : -1}
          building={building}
          floorPos={floorPos}
          onSelect={select}
        />
        <div className="hero-scrim pointer-events-none absolute inset-0" />

        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6">
          {/* Overview */}
          <div className={`stop-panel ${active < 0 ? 'is-on' : ''}`} aria-hidden={active >= 0}>
            <p className="mono-label mb-5">Digital marketing + web development</p>
            <h1 className="font-display text-[2.5rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Websites and marketing, built as one system.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-soft sm:text-lg">
              TAIO Hub designs and builds your website, then brings people to it through search, ads and
              social. One team, with every part connected.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-primary group" tabIndex={active < 0 ? 0 : -1}>
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <button onClick={() => goTo(0)} className="btn-ghost gap-2" tabIndex={active < 0 ? 0 : -1}>
                Scroll to tour the city, tap a building to go inside
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* One panel per district */}
          {districts.map((d, i) => (
            <article
              key={d.id}
              className={`stop-panel ${active === i && building < 0 ? 'is-on' : ''}`}
              style={{ ['--c' as string]: d.color }}
              aria-hidden={active !== i || building >= 0}
            >
              <p className="mono-label !text-[var(--c)]">
                {String(i + 1).padStart(2, '0')} / {String(STOPS).padStart(2, '0')} · {d.tag}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{d.name}</h2>
              <p className="mono-label mt-6">Why it matters</p>
              <p className="mt-2 max-w-lg text-base leading-relaxed text-ink/90 sm:text-lg">{d.why}</p>
              <p className="mono-label mt-6">
                {d.floors.length} floors · {d.floors.map((f) => f.name).slice(0, 3).join(', ')} and more
              </p>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-soft">{d.desc}</p>
              <button
                onClick={() => enter(i)}
                tabIndex={active === i && building < 0 ? 0 : -1}
                className="btn-primary group mt-6"
              >
                Go inside the building
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </article>
          ))}
        </div>

        {/* Rail: where you are in the tour */}
        <nav className={`city-rail ${building >= 0 ? 'hidden' : ''}`} aria-label="Services tour">
          {districts.map((d, i) => (
            <button
              key={d.id}
              onClick={() => goTo(i)}
              aria-label={d.name}
              aria-current={active === i}
              className="city-rail-dot"
              style={{ ['--c' as string]: d.color }}
            >
              <span>{d.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {building >= 0 && (
        <>
          {/* scroll layer: one screen per floor, so scrolling moves up and down the building */}
          <div
            ref={(node) => {
              layerRef.current = node;
              if (node && node.scrollTop === 0 && startFloor.current > 0) {
                node.scrollTop = startFloor.current * node.clientHeight;
                startFloor.current = 0;
              }
            }}
            onScroll={onLayerScroll}
            className="fixed inset-0 z-30 overflow-y-auto overscroll-contain"
            style={{ scrollSnapType: 'y mandatory' }}
            aria-hidden="true"
          >
            {districts[building].floors.map((f) => (
              <div key={f.name} style={{ height: '100svh', scrollSnapAlign: 'start' }} />
            ))}
          </div>

          {/* building panel, above the scroll layer */}
          {(() => {
            const d = districts[building];
            return (
              <div className="pointer-events-none fixed inset-0 z-40" style={{ ['--c' as string]: d.color }}>
                <div className="relative mx-auto h-full max-w-7xl px-6">
                  <button
                    onClick={leave}
                    className="btn-ghost pointer-events-auto absolute left-6 top-24 gap-2 !px-4 !py-2 text-sm backdrop-blur"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to the city
                  </button>
                  <article className="stop-panel is-on" style={{ pointerEvents: "none" }} aria-label={`${d.name} building`}>
                    <p className="mono-label !text-[var(--c)]">
                      Inside · floor {floor + 1} of {d.floors.length}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{d.name}</h2>
                    <div className="mt-5 rounded-xl border border-[var(--c)]/40 bg-night/70 p-4 backdrop-blur" aria-live="polite">
                      <p className="font-display text-xl font-semibold text-ink">{d.floors[floor].name}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-soft sm:text-base">{d.floors[floor].desc}</p>
                    </div>
                    <p className="mono-label mt-4">Scroll to move up and down the floors</p>
                    <ul className="mt-2 grid grid-cols-2 gap-1">
                      {[...d.floors.keys()].reverse().map((fi) => (
                        <li key={fi}>
                          <button
                            onClick={() => toFloor(fi)}
                            aria-pressed={floor === fi}
                            className={`pointer-events-auto flex w-full items-center gap-2 rounded-md border px-2.5 py-1 text-left text-xs transition-colors sm:text-sm ${
                              floor === fi
                                ? 'border-[var(--c)] bg-white/5 text-ink'
                                : 'border-transparent text-soft hover:border-[var(--c)]/50 hover:text-ink'
                            }`}
                          >
                            <span className="font-mono text-[0.65rem] text-[var(--c)]">{String(fi + 1).padStart(2, '0')}</span>
                            {d.floors[fi].name}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className="pointer-events-auto mt-4">
                      <Link href="/contact" className="btn-primary group">
                        Ask about this service
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </div>
              </div>
            );
          })()}
        </>
      )}
    </section>
  );
}
