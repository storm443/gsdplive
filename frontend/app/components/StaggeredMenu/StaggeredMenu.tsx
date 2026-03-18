"use client";

/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useLayoutEffect, useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
}

export interface StaggeredMenuSocial {
  label: string;
  link: string;
}

interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocial[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string; // We'll ignore this since we have our own logo in Navbar
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  accentColor?: string;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#082f49', '#06b6d4'], // Tailwind cyan-900 -> cyan-500
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className = '',
  menuButtonColor = 'currentColor',
  openMenuButtonColor = 'currentColor',
  changeMenuColorOnOpen = true,
  isFixed = false,
  accentColor = '#06b6d4',
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}) => {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const panelRef = useRef<HTMLDivElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerElsRef = useRef<Element[]>([]);

  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);



  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);

  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const busyRef = useRef(false);

  const itemEntranceTweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;

      const l1 = line1Ref.current;
      const l2 = line2Ref.current;
      const l3 = line3Ref.current;
      const icon = iconRef.current;


      // Note: panel/preContainer might be in portal, toggleBtn/icon in main tree. Both need to exist.
      if (!toggleBtnRef.current || !l1 || !l2 || !l3 || !icon) return;
      
      // If panel doesn't exist yet (portal not rendered?), default animation init might fail for panel but proceed for button?
      // Actually portal renders immediately? Yes if mounted.
      
      if (panel && preContainer) {
          let preLayers: Element[] = [];
          if (preContainer) {
            preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer'));
          }
          preLayerElsRef.current = preLayers;

          const offscreen = position === 'left' ? -100 : 100;
          gsap.set([panel, ...preLayers], { xPercent: offscreen });
      }

      // Initialize GSAP with explicit centering to avoid CSS conflict
      gsap.set([l1, l2, l3], { 
        xPercent: -50, 
        yPercent: -50, 
        transformOrigin: '50% 50%' 
      });

      gsap.set(l1, { y: -6, rotate: 0 });
      gsap.set(l2, { opacity: 1, x: 0 });
      gsap.set(l3, { y: 6, rotate: 0 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });



      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [mounted, menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
    const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
    const socialTitle = panel.querySelector('.sm-socials-title');
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));

    const layerStates = layers.map(el => ({ el, start: Number(gsap.getProperty(el, 'xPercent')) }));
    const panelStart = Number(gsap.getProperty(panel, 'xPercent'));

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStartRatio = 0.15;
      const itemsStart = panelInsertTime + panelDuration * itemsStartRatio;

      tl.to(
        itemEls,
        { yPercent: 0, rotate: 0, duration: 1, ease: 'power4.out', stagger: { each: 0.1, from: 'start' } },
        itemsStart
      );

      if (numberEls.length) {
        tl.to(
          numberEls,
          { duration: 0.6, ease: 'power2.out', '--sm-num-opacity': 1, stagger: { each: 0.08, from: 'start' } },
          itemsStart + 0.1
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;

      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => { gsap.set(socialLinks, { clearProps: 'opacity' }); }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all = [...layers, panel];
    closeTweenRef.current?.kill();

    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel'));
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

        const numberEls = Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item'));
        if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 });

        const socialTitle = panel.querySelector('.sm-socials-title');
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link'));
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;
    const l3 = line3Ref.current;
    if (!icon || !l1 || !l2 || !l3) return;

    spinTweenRef.current?.kill();

    if (opening) {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out', duration: 0.5 } })
        .to(l1, { y: 0, rotate: 45 }, 0)
        .to(l2, { opacity: 0, x: 10 }, 0)
        .to(l3, { y: 0, rotate: -45 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut', duration: 0.35 } })
        .to(l1, { y: -6, rotate: 0 }, 0)
        .to(l2, { opacity: 1, x: 0 }, 0)
        .to(l3, { y: 6, rotate: 0 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  React.useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);



  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateIcon(target);
    animateColor(target);
  }, [playOpen, playClose, animateIcon, animateColor, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateIcon(false);
      animateColor(false);
    }
  }, [playClose, animateIcon, animateColor, onMenuClose]);

  React.useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);
  
  // Render portal content
  const renderPortal = () => {
      if (!mounted) return null;
      return createPortal(
        <div
            className="sm-portal-root"
            style={accentColor ? { '--sm-accent': accentColor } as React.CSSProperties : undefined}
            data-position={position}
        >
             <div
              ref={preLayersRef}
              className="sm-prelayers fixed top-0 right-0 bottom-0 pointer-events-none z-[9995] h-screen w-1/2"
              aria-hidden="true"
            >
              {(() => {
                const raw = colors && colors.length ? colors.slice(0, 4) : ['#1e1e22', '#35353c'];
                let arr = [...raw];
                if (arr.length >= 3) {
                  const mid = Math.floor(arr.length / 2);
                  arr.splice(mid, 1);
                }
                return arr.map((c, i) => (
                  <div
                    key={i}
                    className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0"
                    style={{ background: c }}
                  />
                ));
              })()}
            </div>
            
             <aside
              id="staggered-menu-panel"
              ref={panelRef}
              className="staggered-menu-panel fixed top-0 right-0 w-1/2 h-screen bg-background/95 backdrop-blur-[12px] flex flex-col p-[6em_1em_2em_1em] overflow-y-auto z-[10000]"
              aria-hidden={!open}
            >
              <div className="absolute top-6 right-6 z-50">
                 <button 
                    onClick={closeMenu}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-foreground/10 hover:bg-foreground/20 text-foreground transition-all hover:scale-110 active:scale-95"
                    aria-label="Close menu"
                 >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                 </button>
              </div>
              <div className="sm-panel-inner flex-1 flex flex-col gap-5 items-center justify-center w-full max-w-[1400px] mx-auto">
                <ul
                  className="sm-panel-list list-none m-0 p-0 flex flex-col gap-4 items-center w-full text-center"
                  role="list"
                  data-numbering={displayItemNumbering || undefined}
                >
                  {items && items.length ? (
                    items.map((it, idx) => (
                      <li className="sm-panel-itemWrap relative overflow-hidden leading-none" key={it.label + idx}>
                        <a
                          className="sm-panel-item relative text-foreground font-space font-extrabold text-[clamp(2rem,5vw,5rem)] cursor-pointer leading-[1.1] tracking-[-0.04em] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-0 md:pr-[1.4em] text-center"
                          href={it.link}
                          aria-label={it.ariaLabel}
                          data-index={idx + 1}
                          onClick={closeMenu}
                        >
                          <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform hover:text-[#06b6d4] transition-colors whitespace-normal">
                            {it.label}
                          </span>
                        </a>
                      </li>
                    ))
                  ) : (
                    <li className="sm-panel-itemWrap relative overflow-hidden leading-none" aria-hidden="true">
                      <span className="sm-panel-item relative text-black font-semibold text-[4rem] cursor-pointer leading-none tracking-[-2px] uppercase transition-[background,color] duration-150 ease-linear inline-block no-underline pr-[1.4em]">
                        <span className="sm-panel-itemLabel inline-block [transform-origin:50%_100%] will-change-transform">
                          No items
                        </span>
                      </span>
                    </li>
                  )}
                </ul>

                {displaySocials && socialItems && socialItems.length > 0 && (
                  <div className="sm-socials mt-12 pt-8 border-t border-foreground/10 flex flex-col gap-3 items-center w-full max-w-md" aria-label="Social links">
                    <h3 className="sm-socials-title m-0 text-sm font-bold tracking-widest uppercase [color:var(--sm-accent,#ff0000)]">Connect</h3>
                    <ul
                      className="sm-socials-list list-none m-0 p-0 flex flex-col items-center justify-center gap-3"
                      role="list"
                    >
                      {socialItems.map((s, i) => (
                        <li key={s.label + i} className="sm-socials-item">
                          <a
                            href={s.link}
                            onClick={closeMenu}
                            className="sm-socials-link text-sm font-medium text-foreground/60 hover:text-foreground no-underline relative inline-block py-[2px] transition-[color,opacity] duration-300 ease-linear"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
            <style>{`
                .sm-portal-root .sm-prelayers { position: fixed; top: 0; right: 0; bottom: 0; pointer-events: none; z-index: 9995; }
                .sm-portal-root .staggered-menu-panel { position: fixed; top: 0; right: 0; width: 20%; min-width: 300px; max-width: 100%; height: 100vh; background: var(--background); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: flex; flex-direction: column; padding: 6em 1.5em 2em 1.5em; overflow-y: auto; z-index: 10000; scrollbar-width: none; }
                @media (max-width: 768px) {
                  .sm-portal-root .staggered-menu-panel { width: 100%; min-width: 0; }
                  .sm-portal-root .sm-prelayers { width: 100%; }
                }
                @media (min-width: 769px) {
                   .sm-portal-root .sm-prelayers { width: 20%; min-width: 300px; }
                }
                .sm-portal-root .staggered-menu-panel::-webkit-scrollbar { display: none; }
                .sm-portal-root .sm-panel-inner { flex: 1; display: flex; flex-direction: column; gap: 1.25rem; width: 100%; max-width: 1400px; margin: 0 auto; }
                .sm-portal-root .sm-socials { margin-top: auto; padding-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem; }
                .sm-portal-root .sm-socials-title { margin: 0; font-size: 1rem; font-weight: 500; color: var(--sm-accent, #ff0000); }
                .sm-portal-root .sm-socials-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; }
                .sm-portal-root .sm-socials-list .sm-socials-link { opacity: 1; transition: opacity 0.3s ease; }
                .sm-portal-root .sm-socials-list:hover .sm-socials-link:not(:hover) { opacity: 0.35; } 
                .sm-portal-root .sm-socials-list:focus-within .sm-socials-link:not(:focus-visible) { opacity: 0.35; }
                .sm-portal-root .sm-socials-list .sm-socials-link:hover,
                .sm-portal-root .sm-socials-list .sm-socials-link:focus-visible { opacity: 1; }
                .sm-portal-root .sm-socials-link:focus-visible { outline: 2px solid var(--sm-accent, #ff0000); outline-offset: 3px; }
                .sm-portal-root .sm-socials-link { font-size: 13px; font-weight: 500; color: var(--foreground); text-decoration: none; position: relative; padding: 2px 0; display: inline-block; transition: color 0.3s ease, opacity 0.3s ease; }
                .sm-portal-root .sm-socials-link:hover { color: var(--sm-accent, #ff0000); }
                .sm-portal-root .sm-panel-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; align-items: center; width: 100%; }
                .sm-portal-root .sm-panel-item { position: relative; color: var(--foreground); font-weight: 700; font-size: 20px; cursor: pointer; line-height: 1.1; letter-spacing: -0.02em; text-transform: uppercase; transition: background 0.25s, color 0.25s; display: inline-block; text-decoration: none; padding-right: 0; text-align: center; }
                .sm-portal-root .sm-panel-itemLabel { display: inline-block; will-change: transform; transform-origin: 50% 100%; white-space: normal; }
                .sm-portal-root .sm-panel-item:hover { color: var(--sm-accent, #ff0000); }
                .sm-portal-root .sm-panel-list[data-numbering] { counter-reset: smItem; }
                .sm-portal-root .sm-panel-list[data-numbering] .sm-panel-item::after { display: none; } 
                @media (min-width: 1024px) {
                   .sm-portal-root .sm-panel-item { font-size: 20px; padding-right: 1.4em; }
                   .sm-portal-root .sm-panel-list[data-numbering] .sm-panel-item::after { display: block; counter-increment: smItem; content: counter(smItem, decimal-leading-zero); position: absolute; top: 0.1em; right: 0; font-size: 13px; font-weight: 700; color: var(--sm-accent, #ff0000); letter-spacing: 0; pointer-events: none; user-select: none; opacity: var(--sm-num-opacity, 0); font-family: var(--font-space); }
                }
            `}</style>
        </div>,
        document.body
      );
  };

  return (
    <div
      className={`sm-scope z-40 ${isFixed ? 'fixed top-0 left-0 w-screen h-screen overflow-hidden' : 'relative w-auto h-auto'}`}
    >
      <div
        className={
          (className ? className + ' ' : '') + 'staggered-menu-wrapper pointer-events-none relative w-full h-full'
        }
        data-open={open || undefined}
      >
        <header
          className="staggered-menu-header relative flex items-center justify-end pointer-events-none z-20"
          aria-label="Main navigation header"
        >
          {/* External toggle button (placed in Navbar) */}
          <button
            ref={toggleBtnRef}
            className="sm-toggle relative inline-flex items-center gap-[0.3rem] bg-transparent border-0 cursor-pointer text-foreground font-medium leading-none overflow-visible pointer-events-auto p-2"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="staggered-menu-panel"
            onClick={toggleMenu}
            type="button"
          >


            <span
              ref={iconRef}
              className="sm-icon relative w-[24px] h-[24px] shrink-0 inline-flex items-center justify-center [will-change:transform]"
              aria-hidden="true"
            >
              <span
                ref={line1Ref}
                className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] [will-change:transform]"
              />
              <span
                ref={line2Ref}
                className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] [will-change:transform]"
              />
              <span
                ref={line3Ref}
                className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] [will-change:transform]"
              />
            </span>
          </button>
        </header>

        {mounted ? renderPortal() : null}
      </div>
      
       <style>{`
        .sm-scope .staggered-menu-wrapper { position: relative; width: 100%; height: 100%; z-index: 40; pointer-events: none; }
        .sm-scope .staggered-menu-header { position: relative; width: auto; height: auto; display: inline-flex; align-items: center; justify-content: center; padding: 0; background: transparent; z-index: 20; pointer-events: auto; }
        .sm-scope .staggered-menu-header > * { pointer-events: auto; }
        .sm-scope .sm-logo { display: flex; align-items: center; user-select: none; }
        .sm-scope .sm-logo-img { display: block; height: 32px; width: auto; object-fit: contain; }
        .sm-scope .sm-toggle { position: relative; display: inline-flex; align-items: center; gap: 0.3rem; background: transparent; border: none; cursor: pointer; color: var(--foreground); font-weight: 500; line-height: 1; overflow: visible; }
        .sm-scope .sm-toggle:focus-visible { outline: 2px solid #ffffffaa; outline-offset: 4px; border-radius: 4px; }
        .sm-scope .sm-line:last-of-type { margin-top: 6px; }
        .sm-scope .sm-toggle-textWrap { position: relative; margin-right: 0.5em; display: inline-block; height: 1em; overflow: hidden; white-space: nowrap; width: var(--sm-toggle-width, auto); min-width: var(--sm-toggle-width, auto); }
        .sm-scope .sm-toggle-textInner { display: flex; flex-direction: column; line-height: 1; }
        .sm-scope .sm-toggle-line { display: block; height: 1em; line-height: 1; }
        .sm-scope .sm-icon { position: relative; width: 14px; height: 14px; flex: 0 0 14px; display: inline-flex; align-items: center; justify-content: center; will-change: transform; }
        .sm-scope .sm-panel-itemWrap { position: relative; overflow: hidden; line-height: 1; }
        .sm-scope .sm-icon-line { position: absolute; left: 50%; top: 50%; width: 100%; height: 2px; background: currentColor; border-radius: 2px; will-change: transform; }
        .sm-scope .sm-line { display: none !important; }
       `}</style>
    </div>
  );
};

export default StaggeredMenu;
