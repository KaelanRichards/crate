import got from "got";
import * as cheerio from "cheerio";

export type ScrapeResult = {
  url: string;
  finalUrl: string;
  html: string;
  og: Record<string, string>;
  jsonld: unknown[];
};

export async function scrape(url: string): Promise<ScrapeResult> {
  const response = await got(url, {
    followRedirect: true,
    headers: {
      "User-Agent": "CrateBot/0.1"
    }
  });
  const html = response.body;
  const finalUrl = response.url;
  const $ = cheerio.load(html);

  const og: Record<string, string> = {};
  $("meta[property^='og:'],meta[name^='og:']").each((_, element) => {
    const node = $(element);
    const prop = node.attr("property") ?? node.attr("name");
    const content = node.attr("content") ?? "";
    if (prop) {
      og[prop.toLowerCase()] = content;
    }
  });

  const jsonld: unknown[] = [];
  $("script[type='application/ld+json']").each((_, element) => {
    const raw = $(element).text();
    try {
      const parsed = JSON.parse(raw.trim());
      if (Array.isArray(parsed)) {
        jsonld.push(...parsed);
      } else {
        jsonld.push(parsed);
      }
    } catch (error) {
      console.warn("Failed to parse JSON-LD", error);
    }
  });

  return { url, finalUrl, html, og, jsonld };
}
