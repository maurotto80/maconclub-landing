"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { helpArticles, helpCategories } from "@/data/help-content";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("it");
}

export default function HelpSearch() {

  const [search, setSearch] = useState("");

  const results = useMemo(() => {

    const words = normalize(search.trim()).split(/\s+/).filter(Boolean);

    if (!words.length) return [];

    return helpArticles.filter((article) => {

      const category = helpCategories.find(
        item => item.slug === article.category
      );

      const text = normalize([
        article.title,
        article.description,
        article.category,
        category?.title || "",
        ...article.keywords,
      ].join(" "));

      return words.every(word => text.includes(word));

    });

  }, [search]);

  return (
    <div className="mx-auto w-full max-w-2xl text-left">

      <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white px-5 shadow-xl focus-within:ring-4 focus-within:ring-blue-400/30">

        <span aria-hidden="true" className="text-xl text-slate-400">
          &#9906;
        </span>

        <input
          type="search"
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Cerca atleti, ricevute, pagamenti..."
          aria-label="Cerca una guida MaconClub"
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-slate-900 outline-none placeholder:text-slate-400"
        />

      </div>

      {search.trim() && (

        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

          <div
            aria-live="polite"
            className="border-b border-slate-100 px-5 py-3 text-xs font-semibold text-slate-500"
          >
            {results.length} risultati
          </div>

          {results.length ? (

            <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">

              {results.map(article => (

                <Link
                  key={`${article.category}-${article.slug}`}
                  href={`/help/${article.category}/${article.slug}`}
                  className="block p-5 transition hover:bg-blue-50"
                >

                  <div className="flex items-center justify-between gap-2 text-sm text-blue-600">

                    <span>
                      {helpCategories.find(
                        item => item.slug === article.category
                      )?.title}
                    </span>

                    {article.videoUrl && <span>Video</span>}

                  </div>

                  <h3 className="mt-1 font-bold text-slate-900">
                    {article.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {article.description}
                  </p>

                </Link>

              ))}

            </div>

          ) : (

            <p className="p-5 text-sm text-slate-600">
              Nessuna guida trovata. Prova con altre parole chiave.
            </p>

          )}
        </div>

      )}

    </div>
  );
}