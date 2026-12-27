//app/help/[category]/page.tsx

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  helpCategories,
  helpArticles,
} from "@/data/help-content";

type Props = {
  params: Promise<{
    category: string;
  }>;
};

// =====================================================
// SEO DINAMICO CATEGORIE HELP CENTER
// =====================================================
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { category: categorySlug } = await params;

  const category = helpCategories.find(
    (item) => item.slug === categorySlug
  );

  if (!category) {
    return {
      title: "Categoria non trovata | MaconClub",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical =
    `https://maconclub.com/help/${category.slug}`;

  const title =
    `Guide e tutorial ${category.title} | MaconClub`;

  const description =
    `Consulta guide e videotutorial MaconClub dedicati a ${category.title}. Scopri come utilizzare le funzionalità del gestionale sportivo.`;

  return {
    title,
    description,

    alternates: {
      canonical,
    },

    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "MaconClub",
      type: "website",
    },
  };
}

export default async function HelpCategoryPage({
  params,
}: Props) {
  const { category: categorySlug } = await params;

  const category = helpCategories.find(
    (c) => c.slug === categorySlug
  );

  if (!category) {
    notFound();
  }

  // Recupera tutte le guide della categoria selezionata
const articles = helpArticles.filter(
  (article) => article.category === categorySlug
);

  return (
    <main className="min-h-screen bg-slate-50">

      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white">

        <div className="mx-auto max-w-6xl px-6 py-12">

          <Link
            href="/help"
            className="text-sm font-medium text-blue-300 hover:text-white"
          >
            &larr; Centro Assistenza
          </Link>

          <div className="mt-7 flex items-center gap-4">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-3xl">
              {category.emoji}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {category.title}
            </h1>

          </div>

          <p className="mt-4 text-slate-300">
            Guide e videotutorial dedicati a {category.title}.
          </p>

        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6">

        <div className="flex items-center justify-between gap-4">

          <h2 className="text-2xl font-bold text-slate-900">
            Guide disponibili
          </h2>

          <span className="text-sm text-slate-500">
            {articles.length} risultati
          </span>

        </div>

        {articles.length === 0 ? (

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center">

            <h3 className="text-lg font-bold text-slate-900">
              Guide in preparazione
            </h3>

            <p className="mt-3 text-sm text-slate-600">
              Nessuna guida disponibile al momento.
            </p>

            <Link
              href="/help"
              className="mt-5 inline-block font-semibold text-blue-600"
            >
              Esplora le altre categorie &rarr;
            </Link>

          </div>

        ) : (

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {articles.map((article) => (

              <Link
                key={article.slug}
                href={`/help/${categorySlug}/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >

                <div className="relative aspect-video overflow-hidden bg-slate-200">

                  {article.thumbnailUrl ? (
                    <Image
                      src={article.thumbnailUrl}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-4xl text-blue-600">
                      &#9654;
                    </div>
                  )}

                  {article.videoUrl && (
                    <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
                      &#9654;
                    </div>
                  )}

                </div>

                <div className="flex flex-1 flex-col p-5">

                  <h3 className="text-lg font-bold leading-snug text-slate-900">
                    {article.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {article.description}
                  </p>

                  <div className="mt-5 text-sm font-semibold text-blue-600">
                    {article.videoUrl ? "Guarda il tutorial" : "Leggi la guida"} &rarr;
                  </div>

                </div>
              </Link>

            ))}

          </div>
        )}

      </section>
    </main>
  );
}