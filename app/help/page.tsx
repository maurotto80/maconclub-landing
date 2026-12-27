//app/help/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import HelpSearch from "@/components/HelpSearch";

import {
  helpCategories,
  helpArticles,
} from "@/data/help-content";

export const metadata: Metadata = {
  title: "Centro Assistenza MaconClub | Guide e Videotutorial",

  description:
    "Centro Assistenza MaconClub: consulta guide, videotutorial e documentazione per gestire atleti, allenamenti, pagamenti, convocazioni e tutte le funzionalità del gestionale.",

  alternates: {
    canonical: "https://maconclub.com/help",
  },

  openGraph: {
    title: "Centro Assistenza MaconClub | Guide e Videotutorial",
    description:
      "Scopri guide e videotutorial per utilizzare MaconClub e gestire al meglio la tua società sportiva.",
    url: "https://maconclub.com/help",
    siteName: "MaconClub",
    type: "website",
  },
};


// =====================================================
// 🎥 CONTATORE VIDEO PER CATEGORIA
// =====================================================

const videoCountByCategory = helpArticles.reduce<
  Record<string, number>
>((counts, article) => {

  if (article.videoUrl) {
    counts[article.category] =
      (counts[article.category] || 0) + 1;
  }

  return counts;

}, {});

// =====================================================
// 📚 CATEGORIE CON VIDEO PRIMA DELLE ALTRE
// =====================================================

const sortedCategories = [...helpCategories].sort((a, b) => {
  const countA = videoCountByCategory[a.slug] || 0;
  const countB = videoCountByCategory[b.slug] || 0;

  return Number(countB > 0) - Number(countA > 0);
});

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      <section className="relative overflow-hidden bg-slate-900 px-6 py-14 text-white sm:py-20">

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.28),transparent_65%)]" />

        <div className="relative mx-auto max-w-3xl text-center">

          <p className="mb-4 text-sm font-semibold text-blue-300">
            MaconClub Help Center
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Centro Assistenza MaconClub
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Guide e videotutorial per utilizzare al meglio
            il gestionale della tua societ&agrave; sportiva.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <HelpSearch />
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <span>
              <strong className="text-white">{helpCategories.length}</strong> categorie
            </span>

            <span>
              <strong className="text-white">
                {helpArticles.filter(item => item.videoUrl).length}
              </strong>{" "}videotutorial
            </span>
          </div>

        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">

        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Esplora le categorie
        </h2>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {sortedCategories.map((item) => {
            const count = helpArticles.filter(
              article => article.category === item.slug
            ).length;

            const videos = videoCountByCategory[item.slug] || 0;

            return (
              <Link
                key={item.slug}
                href={`/help/${item.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    {item.emoji}
                  </div>

                  {videos > 0 && (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {videos} video
                    </span>
                  )}

                </div>

                <div className="mt-4 flex items-center justify-between gap-3">

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <span className="text-blue-600 transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>

                </div>

                <p className="mt-2 text-sm text-slate-500">
                  {count > 0
                    ? `${count} ${count === 1 ? "guida disponibile" : "guide disponibili"}`
                    : "Guide in preparazione"}
                </p>

              </Link>
            );
          })}

        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-6 sm:pb-16">

        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-blue-100 bg-blue-50 p-7 sm:flex-row sm:items-center">

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Hai bisogno di assistenza?
            </h2>

            <p className="mt-2 text-sm text-slate-600">
              Contatta direttamente il team MaconClub.
            </p>
          </div>

          <a
            href="https://wa.me/393273213234"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Contattaci su WhatsApp
          </a>

        </div>
      </section>

    </main>
  );
}