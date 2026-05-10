'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function PageEffects() {
  const pathname = usePathname();
  const rafRef = useRef<number | null>(null);
  const ringPos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = document.querySelector<HTMLDivElement>('.custom-cursor');
    const ring = document.querySelector<HTMLDivElement>('.custom-cursor-ring');
    if (!cursor) return;

    const moveCursor = (event: MouseEvent) => {
      cursorPos.current = { x: event.clientX, y: event.clientY };
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };

    // Smooth ring follow
    const animateRing = () => {
      if (ring) {
        ringPos.current.x += (cursorPos.current.x - ringPos.current.x) * 0.12;
        ringPos.current.y += (cursorPos.current.y - ringPos.current.y) * 0.12;
        ring.style.left = `${ringPos.current.x}px`;
        ring.style.top = `${ringPos.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animateRing);
    };
    rafRef.current = requestAnimationFrame(animateRing);

    document.addEventListener('mousemove', moveCursor);

    const interactiveElements = Array.from(
      document.querySelectorAll<HTMLButtonElement | HTMLAnchorElement | HTMLInputElement | HTMLTextAreaElement>('a, button, input, textarea')
    );

    const handleEnter = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(3.5)';
      cursor.style.background = 'transparent';
      cursor.style.border = '1.5px solid #dcc1b3';
      if (ring) {
        ring.style.width = '56px';
        ring.style.height = '56px';
        ring.style.opacity = '0.4';
      }
    };

    const handleLeave = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = '#dcc1b3';
      cursor.style.border = 'none';
      if (ring) {
        ring.style.width = '38px';
        ring.style.height = '38px';
        ring.style.opacity = '1';
      }
    };

    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', handleEnter);
      element.addEventListener('mouseleave', handleLeave);
    });

    // Scroll reveal with stagger for children
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );

    revealItems.forEach((item) => observer.observe(item));

    // Parallax hero image subtle effect
    const heroImg = document.querySelector<HTMLImageElement>('.hero-parallax-img');
    const handleScroll = () => {
      if (!heroImg) return;
      const scrollY = window.scrollY;
      heroImg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.08)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Nav shrink on scroll
    const nav = document.querySelector<HTMLElement>('.main-nav');
    const handleNavScroll = () => {
      if (!nav) return;
      if (window.scrollY > 80) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleNavScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', handleEnter);
        element.removeEventListener('mouseleave', handleLeave);
      });
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
