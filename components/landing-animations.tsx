'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LandingAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.headline-word', {
        yPercent: 60,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.05,
      });

      gsap.from(['.subhead', '.join-column'], {
        y: 12,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.55,
      });

      gsap.from(
        ['.join-stamp', '.join-pitch', '.join-column .form', '.join-perks li', '.join-sign'],
        {
          y: 8,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          delay: 0.75,
        }
      );

      gsap.from('.pillar', {
        y: 18,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.pillars',
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
