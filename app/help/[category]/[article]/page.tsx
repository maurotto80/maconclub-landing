import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  helpCategories,
  helpArticles,
} from "@/data/help-content";

type Props = {
  params: Promise<{
    category: string;
    article: string;
  }>;
};

// =====================================================
// SEO DINAMICO PER OGNI TUTORIAL
// =====================================================
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { category, article } = await params;

  const selectedArticle = helpArticles.find(
    (item) =>
      item.category === category &&
      item.slug === article
  );

  if (!selectedArticle) {
    return {
      title: "Tutorial non trovato | MaconClub",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical =
    `https://maconclub.com/help/${category}/${article}`;

  return {
    title: `${selectedArticle.title} | MaconClub`,

    description: selectedArticle.description,

    alternates: {
      canonical,
    },

    openGraph: {
      title: `${selectedArticle.title} | MaconClub`,
      description: selectedArticle.description,
      url: canonical,
      siteName: "MaconClub",
      type: "article",
    },
  };
}

export default async function HelpArticlePage({
  params,
}: Props) {
  const { category, article } = await params;

  // Recupera la categoria
  const selectedCategory = helpCategories.find(
    (item) => item.slug === category
  );

  // Recupera il tutorial
  const selectedArticle = helpArticles.find(
    (item) =>
      item.category === category &&
      item.slug === article
  );

  if (!selectedCategory || !selectedArticle) {
    notFound();
  }

  const relatedArticles = helpArticles.filter(
    item => item.category === category && item.slug !== article
  );

  return (
    <main className="min-h-screen bg-slate-50">

      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white">

        <div className="mx-auto max-w-6xl px-6 py-12">

          <nav aria-label="Percorso" className="flex flex-wrap gap-2 text-sm text-blue-300">

            <Link href="/help" className="hover:text-white">
              Help Center
            </Link>

            <span>/</span>

            <Link href={`/help/${category}`} className="hover:text-white">
              {selectedCategory.title}
            </Link>

          </nav>

          <h1 className="mt-6 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            {selectedArticle.title}
          </h1>

          <p className="mt-4 max-w-3xl leading-relaxed text-slate-300">
            {selectedArticle.description}
          </p>

        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-7 px-5 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_290px]">

        <div className="min-w-0 space-y-6">

          {selectedArticle.videoUrl && (

            <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lg">

              <iframe
                src={selectedArticle.videoUrl}
                title={selectedArticle.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />

            </div>

          )}

          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">

            <h2 className="text-xl font-bold text-slate-900">
              Informazioni sul tutorial
            </h2>

            <p className="mt-4 leading-relaxed text-slate-600">
              {selectedArticle.description}
            </p>

            {selectedArticle.faq && selectedArticle.faq.length > 0 && (

              <div className="mt-8 border-t border-slate-200 pt-7">

                <h2 className="text-xl font-bold text-slate-900">
                  Domande frequenti
                </h2>

                <div className="mt-4 space-y-3">

                  {selectedArticle.faq.map((item, index) => (

                    <details
                      key={index}
                      className="group rounded-xl border border-slate-200 p-4"
                    >

                      <summary className="cursor-pointer font-semibold text-slate-900">
                        {item.question}
                      </summary>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </p>

                    </details>

                  ))}

                </div>
              </div>

            )}

          </article>
        </div>

        <aside className="min-w-0">

          <div className="space-y-5 lg:sticky lg:top-28">

            <div className="rounded-2xl border border-slate-200 bg-white p-5">

              <h2 className="font-bold text-slate-900">
                {selectedCategory.title}
              </h2>

              <div className="mt-4 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-blue-700">
                {selectedArticle.title}
              </div>

              {relatedArticles.map((item) => (

                <Link
                  key={item.slug}
                  href={`/help/${category}/${item.slug}`}
                  className="mt-2 block rounded-lg p-3 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
                >
                  {item.title} &rarr;
                </Link>

              ))}

              <Link
                href={`/help/${category}`}
                className="mt-5 block border-t border-slate-200 pt-4 text-sm font-semibold text-blue-600"
              >
                Tutte le guide &rarr;
              </Link>

            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">

              <h2 className="font-bold text-slate-900">
                Ti serve aiuto?
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Contatta il team MaconClub.
              </p>

              <a
                href="https://wa.me/393273213234"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block rounded-xl bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-green-700"
              >
                Scrivici su WhatsApp
              </a>

            </div>
          </div>

        </aside>

      </section>
    </main>
  );
}