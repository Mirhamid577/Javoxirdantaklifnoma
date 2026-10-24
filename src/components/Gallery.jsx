import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Gallery({ data }) {
  const images = data.galleryImages || [];
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: false,
  });
  const [selected, setSelected] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  useEffect(() => {
    if (!emblaApi) return undefined;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <Section className="px-0!">
      <Reveal className="relative z-10 flex flex-col items-center px-6">
        <h2 className="font-great-vibes text-[44px] leading-tight text-[#a3233a]">
          Galereya
        </h2>
        <p className="mt-2 max-w-[300px] font-cormorant-garamond text-lg italic leading-snug text-[#3b2a25]/85">
          Biz uchun qadrli lahzalar
        </p>
      </Reveal>

      <Reveal delay={0.1} y={28} className="relative z-10 mt-8 w-full">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y">
            {images.map((src, index) => {
              const isActive = index === selected;
              return (
                <div key={src} className="min-w-0 flex-[0_0_72%] px-2">
                  <button
                    type="button"
                    aria-label={`Galereya ${index + 1}`}
                    onClick={() => setLightboxIndex(index)}
                    className={`block w-full cursor-zoom-in overflow-hidden rounded-t-full rounded-b-[28px] border-4 border-[#fffaf6] shadow-[0_18px_40px_rgba(90,61,51,0.22)] transition-all duration-500 ${
                      isActive ? "scale-100 opacity-100" : "scale-[0.86] opacity-60"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2} className="relative z-10 mt-6 flex items-center gap-4">
        <button
          type="button"
          aria-label="Oldingi"
          onClick={scrollPrev}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b2a25]/25 bg-white/70 text-[#3b2a25] transition-colors hover:bg-white"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="flex gap-1.5">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Galereya ${index + 1}`}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === selected
                  ? "w-5 bg-[#a3233a]"
                  : "w-1.5 bg-[#3b2a25]/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Keyingi"
          onClick={scrollNext}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3b2a25]/25 bg-white/70 text-[#3b2a25] transition-colors hover:bg-white"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </Reveal>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={images.map((src) => ({ src }))}
      />
    </Section>
  );
}
