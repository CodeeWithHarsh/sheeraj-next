"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { partners, bankers } from "@/data/site";

const AUTO_SLIDE_MS = 2800;
const RESUME_AFTER_MS = 4500;

function LogoCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="flex h-20 w-36 items-center justify-center rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:h-24 sm:w-44 sm:p-5">
      {logo ? (
        <div className="relative h-full w-full">
          <Image
            src={logo}
            alt={name}
            fill
            sizes="(max-width:640px) 144px, 176px"
            className="object-contain"
          />
        </div>
      ) : (
        <span className="text-center font-display text-[1rem] font-semibold tracking-wide text-zinc-800">
          {name}
        </span>
      )}
    </div>
  );
}

function BankerCard({ name, logo }: { name: string; logo?: string }) {
  return (
    <div className="flex h-24 w-44 items-center justify-center rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:h-28 sm:w-52 md:h-32 md:w-60">
      {logo ? (
        <div className="relative h-full w-full">
          <Image
            src={logo}
            alt={name}
            fill
            sizes="(max-width:640px) 176px, (max-width:768px) 208px, 240px"
            className="object-contain"
          />
        </div>
      ) : (
        <span className="text-center font-display text-[1rem] font-semibold tracking-wide text-zinc-800">
          {name}
        </span>
      )}
    </div>
  );
}

/** Mobile-only row carousel: single row, auto-slide, and manual swipe / dot navigation. */
function LogoSlider<T extends { name: string }>({
  items,
  renderItem,
  ariaLabel,
}: {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  ariaLabel: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % items.length;
        scrollToIndex(next);
        return next;
      });
    }, AUTO_SLIDE_MS);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let min = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (dist < min) {
        min = dist;
        closest = i;
      }
    });
    setActive(closest);
  };

  const pauseThenResume = () => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), RESUME_AFTER_MS);
  };

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  const goTo = (i: number) => {
    setActive(i);
    scrollToIndex(i);
    pauseThenResume();
  };

  return (
    <div className="sm:hidden">
      <div
        ref={trackRef}
        role="list"
        aria-label={ariaLabel}
        onScroll={handleScroll}
        onTouchStart={pauseThenResume}
        onPointerDown={pauseThenResume}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-1 scrollbar-none"
      >
        {items.map((item) => (
          <div key={item.name} role="listitem" className="shrink-0 snap-center">
            {renderItem(item)}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-5 flex justify-center gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === i ? "w-5 bg-zinc-800" : "w-1.5 bg-zinc-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="relative scroll-mt-24 py-16 sm:py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Fleet Partners"
          title={
            <>
              A fleet that <span className="text-gold-gradient">delivers.</span>
            </>
          }
          intro="Equipment, logistics, and supply partners who keep every site moving."
          align="center"
          className="mb-12 sm:mb-16"
        />
      </div>

      <LogoSlider items={partners} ariaLabel="Fleet partners" renderItem={(p) => <LogoCard name={p.name} logo={p.logo} />} />

      <div className="container-x hidden sm:block">
        <div className="flex flex-wrap justify-center gap-5">
          {partners.map((p) => (
            <LogoCard key={p.name} name={p.name} logo={p.logo} />
          ))}
        </div>
      </div>

      <div className="container-x mt-16 sm:mt-24 md:mt-32">
        <SectionHeading
          eyebrow="Our Bankers"
          title={
            <>
              Financial strength that <span className="text-gold-gradient">backs us.</span>
            </>
          }
          intro="Leading institutions that fund and underwrite our infrastructure at scale."
          align="center"
          className="mb-12 sm:mb-16"
        />
      </div>

      <LogoSlider items={bankers} ariaLabel="Our bankers" renderItem={(b) => <BankerCard name={b.name} logo={b.logo} />} />

      <div className="container-x hidden sm:block">
        <div className="flex flex-wrap justify-center gap-5">
          {bankers.map((b) => (
            <BankerCard key={b.name} name={b.name} logo={b.logo} />
          ))}
        </div>
      </div>
    </section>
  );
}
