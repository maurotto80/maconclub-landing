import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  desktop: string;
  mobile?: string;
  alt: string;
};

export default function MarketingPageHero({
  children,
  desktop,
  mobile,
  alt,
}: Props) {
  return (
    <section className="mc-page-hero relative overflow-hidden bg-[#0b1930] text-white">

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/25 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-10">

        <div className="min-w-0 text-left">
          {children}
        </div>

        <div className={`relative mx-auto w-full max-w-[500px] ${
          mobile ? "pb-6 pr-[17%]" : ""
        }`}>

          <div className="overflow-hidden rounded-xl border-[5px] border-slate-700 bg-white shadow-2xl">

            <div className="flex items-center gap-1.5 bg-white px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-slate-500">
                MaconClub
              </span>
            </div>

            <img
              src={`/showcase/${desktop}.webp`}
              width={2048}
              height={1280}
              alt={alt}
              className="block h-auto w-full"
            />

          </div>

          {mobile && (
            <div className="absolute bottom-0 right-0 w-[27%] overflow-hidden rounded-[18px] border-[5px] border-slate-700 bg-slate-900 p-0.5 shadow-2xl">
              <img
                src={`/showcase/${mobile}.webp`}
                width={943}
                height={2048}
                alt={`Versione mobile: ${alt}`}
                className="block h-auto w-full rounded-[11px]"
              />
            </div>
          )}

        </div>
      </div>
    </section>
  );
}