"use client";

import React from "react";

const previews = [
  {
    label: "Gestione sportiva",
    desktop: "/showcase/dashboard-desktop.webp",
    mobile: "/showcase/sport-mobile.webp",
    description: "Atleti, gruppi e attività sportive",
  },
  {
    label: "Amministrazione",
    desktop: "/showcase/gestione-desktop.webp",
    mobile: "/showcase/paypal-mobile.webp",
    description: "Gestione amministrativa e pagamenti online (demo)",
  },
  {
    label: "WhatsApp",
    desktop: "/showcase/dashboard-desktop.webp",
    mobile: "/showcase/whatsapp-mobile.webp",
    description: "Comunicazioni e automazioni WhatsApp",
  },
];

function Phone({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-slate-800 bg-slate-900 p-0.5 shadow-2xl sm:rounded-[2rem] sm:border-[7px]">
      <img
        src={src}
        alt={alt}
        width={943}
        height={2048}
        className="h-auto w-full rounded-[1rem] sm:rounded-[1.5rem]"
      />
    </div>
  );
}

export function ProductShowcase() {
  const [active, setActive] = React.useState(0);
  const preview = previews[active];

  const rootRef = React.useRef<HTMLDivElement>(null);
  const previewRef = React.useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = React.useState(true);
  const [motionAllowed, setMotionAllowed] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [pageVisible, setPageVisible] = React.useState(true);
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);

  React.useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateMotion = () => setMotionAllowed(!media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);

    updateMotion();
    updateVisibility();

    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);

    const root = rootRef.current;

    let observer: IntersectionObserver | undefined;

    if (root && "IntersectionObserver" in window) {

      observer = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        { threshold: 0.2 }
      );

      observer.observe(root);

    } else {

      setVisible(true);

    }

    return () => {

      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer?.disconnect();

    };

  }, []);

  React.useEffect(() => {

    if (
      !playing ||
      !motionAllowed ||
      !visible ||
      !pageVisible ||
      hovered ||
      focused
    ) return;

    const timer = window.setTimeout(
      () => setActive(current => (current + 1) % previews.length),
      7000
    );

    return () => window.clearTimeout(timer);

  }, [active, playing, motionAllowed, visible, pageVisible, hovered, focused]);

  React.useEffect(() => {

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const animation = previewRef.current?.animate(
      [
        { opacity: 0.45, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 450,
        easing: "ease-out",
      }
    );

    return () => animation?.cancel();

  }, [active]);

  return (
    <div
      ref={rootRef}
      className="min-w-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >

      <div
        key={active}
        ref={previewRef}
        className="mc-hero-preview relative isolate pb-5 pr-[18%] pt-1 sm:pb-8 sm:pt-5"
      >
        <div className="absolute inset-4 -z-10 rounded-full bg-blue-500/20 blur-[60px]" />

        <div className="overflow-hidden rounded-xl border border-white/20 bg-slate-800 p-1.5 shadow-2xl sm:rounded-2xl sm:p-2">
          <div className="flex items-center gap-1.5 rounded-t-lg bg-white px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-3 text-[10px] font-medium text-slate-600">
              MaconClub
            </span>
          </div>

          <img
            src={preview.desktop}
            alt={preview.description}
            width={2048}
            height={1280}
            className="h-auto w-full rounded-b-lg"
          />
        </div>

        <div className="relative mx-auto h-5 w-1/4 bg-gradient-to-b from-slate-500 to-slate-700" />
        <div className="mx-auto h-2 w-1/2 rounded-t-lg bg-slate-600" />

        <div className="absolute bottom-0 right-0 w-[30%]">
          <Phone
            src={preview.mobile}
            alt={preview.description}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-7">
        {previews.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={active === index}
            onClick={() => {
              setPlaying(false);
              setActive(index);
            }}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${
              active === index
                ? "bg-blue-600 text-white shadow-lg"
                : "border border-white/20 bg-white/5 text-slate-300 hover:bg-white/15"
            }`}
          >
            {item.label}
          </button>
        ))}

        {motionAllowed && (
          <button
            type="button"
            onClick={() => setPlaying(current => !current)}
            aria-label={playing
              ? "Metti in pausa le anteprime"
              : "Riproduci automaticamente le anteprime"}
            className="flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/15"
          >
            {playing ? "\u23F8" : "\u25B6"}
          </button>
        )}
      </div>
    </div>
  );
}

export function MobileShowcase() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[420px]">

      <div className="absolute inset-10 -z-10 rounded-full bg-blue-500/25 blur-[70px]" />

      <div className="grid grid-cols-2 items-center gap-4 sm:gap-6">

        <figure className="transition-transform duration-300 hover:-translate-y-2">
          <Phone
            src="/showcase/sport-mobile.webp"
            alt="Gestione sportiva MaconClub da smartphone"
          />
          <figcaption className="mt-3 text-center text-sm font-medium text-slate-300">
            Gestione club
          </figcaption>
        </figure>

        <figure className="translate-y-4 transition-transform duration-300 hover:translate-y-0">
          <Phone
            src="/showcase/paypal-mobile.webp"
            alt="Pagamento quote online tramite PayPal in ambiente dimostrativo"
          />
          <figcaption className="mt-3 text-center text-sm font-medium text-slate-300">
            Pagamenti famiglie (demo)
          </figcaption>
        </figure>

      </div>
    </div>
  );
}