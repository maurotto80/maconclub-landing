
import type { MetadataRoute } from "next";

import {
  helpCategories,
  helpArticles,
} from "@/data/help-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://maconclub.com";

  // Pagine principali
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/prezzi`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/software-gestionale-asd`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/gestionale-societa-sportiva`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/software-contabilita-asd`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/help`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  mainPages.push(
    {
      url: `${baseUrl}/whatsapp-business`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/pagamenti-online-paypal`,
      changeFrequency: "monthly",
      priority: 0.8,
    }
  );

  // Categorie che contengono almeno una guida
  const categoryPages: MetadataRoute.Sitemap =
    helpCategories
      .filter((category) =>
        helpArticles.some(
          (article) => article.category === category.slug
        )
      )
      .map((category) => ({
        url: `${baseUrl}/help/${category.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }));

  // Singoli articoli e videotutorial
  const articlePages: MetadataRoute.Sitemap =
    helpArticles.map((article) => ({
      url: `${baseUrl}/help/${article.category}/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  return [
    ...mainPages,
    ...categoryPages,
    ...articlePages,
  ];
}
