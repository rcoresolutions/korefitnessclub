import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Play } from "lucide-react";
import Seo, { SITE } from "../components/Seo";
import PageTransition from "../components/PageTransition";
import { PageHero } from "../components/Ui";
import { gallery } from "../data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Kore Fitness Club Gallery",
  url: `${SITE}/gallery`,
  about: { "@type": "HealthClub", name: "Kore Fitness Club" },
  image: gallery
    .filter((g) => g.type === "photo")
    .map((g) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE}${g.src}`,
      name: g.title,
      caption: g.alt,
      width: g.width,
      height: g.height
    })),
  video: gallery
    .filter((g) => g.type === "video")
    .map((g) => ({
      "@type": "VideoObject",
      name: `${g.title} - Kore Fitness Club`,
      description: g.alt,
      thumbnailUrl: `${SITE}${g.poster}`,
      contentUrl: `${SITE}${g.src}`,
      uploadDate: "2026-12-12",
      duration: `PT${g.duration}S`,
      width: g.width,
      height: g.height
    }))
};

const cover = gallery.find((g) => g.type === "photo");

export default function Gallery() {
  const [index, setIndex] = useState(null); // null = lightbox closed
  const touchX = useRef(null);
  const open = index !== null;
  const active = open ? gallery[index] : null;

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(() => setIndex((i) => (i === null ? i : (i + 1) % gallery.length)), []);
  const prev = useCallback(() => setIndex((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, next, prev]);

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
  };

  return (
    <PageTransition variant="zoom">
      <Seo
        title="Gallery - Women-Only Gym in Karachi"
        description="Photos and videos of Kore Fitness Club, a female-only gym in Gulshan-e-Maymar, Karachi: cardio area, free weights, chair workout studio, yoga mats and more."
        path="/gallery"
        image={{ src: cover.src, width: cover.width, height: cover.height, alt: cover.alt }}
        jsonLd={jsonLd}
      />
      <PageHero eyebrow="Gallery" title="Life Inside Kore" text="Photos and videos of our studio, equipment and the space where we train." />
      <section className="section">
        <div className="container">
          <ul className="gallery-masonry">
            {gallery.map((g, i) => (
              <motion.li
                key={g.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              >
                <button className="tile" onClick={() => setIndex(i)} aria-label={`${g.type === "video" ? "Play video" : "View photo"}: ${g.title}`}>
                  <img
                    src={g.thumb}
                    alt={g.alt}
                    width={g.thumbWidth}
                    height={g.thumbHeight}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  {g.type === "video" ? (
                    <span className="play"><Play size={22} fill="currentColor" /></span>
                  ) : (
                    <span className="zoom"><ZoomIn size={20} /></span>
                  )}
                  <span className="caption">{g.title}</span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button className="lightbox-close" aria-label="Close" onClick={close}><X size={28} /></button>
            <button className="lightbox-nav prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); prev(); }}>
              <ChevronLeft size={30} />
            </button>
            <button className="lightbox-nav next" aria-label="Next" onClick={(e) => { e.stopPropagation(); next(); }}>
              <ChevronRight size={30} />
            </button>
            <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
              {active.type === "video" ? (
                <video key={active.id} src={active.src} poster={active.poster} controls autoPlay muted loop playsInline preload="metadata" aria-label={active.alt} />
              ) : (
                <img key={active.id} src={active.src} alt={active.alt} width={active.width} height={active.height} />
              )}
              <p>{active.title} <span className="count">{index + 1} / {gallery.length}</span></p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
