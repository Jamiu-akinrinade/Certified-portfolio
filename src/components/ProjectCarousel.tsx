import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ProjectCarouselProps = {
  images: string[];
  title: string;
};

export default function ProjectCarousel({ images, title }: ProjectCarouselProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;

  const goTo = useCallback(
    (next: number) => {
      if (count < 2) return;
      setIndex((next + count) % count);
    },
    [count],
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Preload the next picture so the carousel changes fast.
  useEffect(() => {
    if (count < 2) return;
    const preload = new Image();
    preload.src = images[(index + 1) % count];
  }, [index, images, count]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  return (
    <div
      className="project-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} pictures`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className="carousel-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <motion.img
          key={index}
          className="carousel-image"
          src={images[index]}
          alt={`${title} — picture ${index + 1} of ${count}`}
          width={1280}
          height={720}
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={index === 0 ? "high" : "low"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          draggable={false}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              className="carousel-arrow carousel-prev"
              aria-label="Previous picture"
              onClick={goPrev}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="carousel-arrow carousel-next"
              aria-label="Next picture"
              onClick={goNext}
            >
              <ChevronRight size={20} />
            </button>
            <div className="carousel-bar">
              <span className="carousel-count" aria-live="polite">
                {index + 1} / {count}
              </span>
              <div className="carousel-dots">
                {images.map((src, dotIndex) => (
                  <button
                    key={`${src}-${dotIndex}`}
                    type="button"
                    className={`carousel-dot ${dotIndex === index ? "is-active" : ""}`}
                    aria-label={`Show picture ${dotIndex + 1} of ${count}`}
                    aria-current={dotIndex === index}
                    onClick={() => goTo(dotIndex)}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
