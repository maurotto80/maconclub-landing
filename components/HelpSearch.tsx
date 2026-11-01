
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

import {
  helpArticles,
  helpCategories,
} from "@/data/help-content";

export default function HelpSearch() {
  const [search, setSearch] = useState("");

  const results = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("it");

    if (!query) return [];

    return helpArticles.filter((article) => {
      const category = helpCategories.find(
        (item) => item.slug === article.category
      );

      const searchableText = [
        article.title,
        article.description,
        article.category,
        category?.title || "",
        ...article.keywords,
      ]
        .join(" ")
        .toLocaleLowerCase("it");

      return searchableText.includes(query);
    });
  }, [search]);

  return (
    <div className="w-full max-w-2xl mx-auto">

      <div className="relative">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="🔎 Cerca una funzionalità..."
          aria-label="Cerca una guida MaconClub"
          className="w-full px-5 py-4 rounded-2xl text-gray-900 bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>

      {search.trim() && (
        <div className="mt-3 bg-white rounded-2xl shadow-xl overflow-hidden text-left">

          {results.length > 0 ? (
            <div className="max-h-96 overflow-y-auto">

              {results.map((article) => {
                const category = helpCategories.find(
                  (item) => item.slug === article.category
                );

                return (
                  <Link
                    key={`${article.category}-${article.slug}`}
                    href={`/help/${article.category}/${article.slug}`}
                    className="block px-5 py-4 border-b border-gray-100 hover:bg-blue-50 transition"
                  >
                    <div className="flex items-center gap-2 text-sm text-blue-600 font-medium">
                      <span>{category?.emoji || "📚"}</span>
                      <span>{category?.title || article.category}</span>
                      {article.videoUrl && <span>🎥 Video</span>}
                    </div>

                    <h3 className="mt-1 font-semibold text-gray-900">
                      {article.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-600">
                      {article.description}
                    </p>
                  </Link>
                );
              })}

            </div>
          ) : (
            <p className="px-5 py-5 text-gray-600 text-sm">
              Nessuna guida trovata. Prova con un'altra parola chiave.
            </p>
          )}

        </div>
      )}

    </div>
  );
}
