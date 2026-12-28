import { getEmDashCollection, getSiteSettings } from "emdash";

import { localizePath, useTranslations, type Locale } from "../i18n/ui";
import { resolveBlogSiteIdentity } from "./site-identity";

const XML_ESCAPE_PATTERNS = [
	[/&/g, "&amp;"],
	[/</g, "&lt;"],
	[/>/g, "&gt;"],
	[/"/g, "&quot;"],
	[/'/g, "&apos;"],
] as const;

function escapeXml(str: string): string {
	let result = str;
	for (const [pattern, replacement] of XML_ESCAPE_PATTERNS) {
		result = result.replace(pattern, replacement);
	}
	return result;
}

const RSS_LANGUAGE: Record<Locale, string> = { es: "es", en: "en" };

export async function buildRssResponse(locale: Locale, siteUrl: URL): Promise<Response> {
	const t = useTranslations(locale);
	const { siteTitle, siteTagline } = resolveBlogSiteIdentity(
		await getSiteSettings(),
		locale,
	);
	const feedPath = localizePath(locale, "/rss.xml");
	const homePath = localizePath(locale, "/");

	const { entries: posts } = await getEmDashCollection("posts", {
		locale,
		orderBy: { published_at: "desc" },
		limit: 20,
	});

	const items = posts
		.map((post) => {
			if (!post.data.publishedAt) return null;
			const pubDate = post.data.publishedAt.toUTCString();

			const postUrl = new URL(
				localizePath(locale, `/posts/${post.data.slug ?? post.id}`),
				siteUrl,
			).href;
			const title = escapeXml(post.data.title || t.untitled);
			const description = escapeXml(post.data.excerpt || "");

			return `    <item>
      <title>${title}</title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
		})
		.filter(Boolean)
		.join("\n");

	const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <description>${escapeXml(siteTagline)}</description>
	<link>${new URL(homePath, siteUrl).href}</link>
	<atom:link href="${new URL(feedPath, siteUrl).href}" rel="self" type="application/rss+xml"/>
    <language>${RSS_LANGUAGE[locale]}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

	return new Response(rss, {
		headers: {
			"Content-Type": "application/rss+xml; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
}
