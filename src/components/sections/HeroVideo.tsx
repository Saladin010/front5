import { useEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { HERO_DATA } from '@/data/product';

/**
 * Section 02: Fixed Hero Video layer (`z-index: 3`) that scales down smoothly
 * (`1 -> 0.93` at 600px) and scrubs playback as the user scrolls through `Hero Content`.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollY } = useScroll();

  // Matches `_reference/motion.json` scrollLinkedTransforms: atScroll0: 1, atScroll600: ~0.931
  const scale = useTransform(scrollY, [0, 600, 1750], [1, 0.931, 0.8]);
  const opacity = useTransform(scrollY, [1350, 1750], [1, 0]);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const progress = Math.max(0, Math.min(1, y / 1750));
    const targetTime = progress * video.duration;
    if (Math.abs(video.currentTime - targetTime) > 0.04) {
      video.currentTime = targetTime;
    }
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  }, []);

  return (
    <section
      data-section-id="section-02-hero-video"
      aria-hidden="true"
      className="fixed inset-0 z-hero-video flex items-start md:items-center justify-center bg-canvas pointer-events-none pt-[84px] md:pt-0"
    >
      <motion.div
        style={{ scale, opacity }}
        className="w-full md:w-[88.6vw] max-w-[1276px] h-[390px] md:h-auto md:aspect-video flex items-center justify-center will-change-transform overflow-hidden"
      >
        <video
          ref={videoRef}
          src={HERO_DATA.videoUrl}
          poster={HERO_DATA.posterUrl}
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover scale-[1.28] md:scale-100"
        />
      </motion.div>
    </section>
  );
}
