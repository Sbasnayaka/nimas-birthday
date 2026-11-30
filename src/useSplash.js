import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export const useSplash = (ref, type) => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (type === 'magical') {
            // Watercolor / Soft Splash for Section 1 & 2
            confetti({
              particleCount: 80,
              spread: 100,
              origin: { y: 0.6 },
              colors: ['#B8B5FF', '#FFC2D1', '#FDE08B', '#FFFFFF'],
              shapes: ['circle', 'square'],
              gravity: 0.5,
              scalar: 1.2,
              drift: 0.5,
            });
          } else if (type === 'stardust') {
            // Golden Stardust for the Final Message
            confetti({
              particleCount: 150,
              spread: 120,
              origin: { y: 0.5 },
              colors: ['#FDE08B', '#FFD700', '#FFF8DC'],
              shapes: ['star'],
              gravity: 0.3,
              scalar: 1.5,
              ticks: 300,
            });
          }
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, type]);
};