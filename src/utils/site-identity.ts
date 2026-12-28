import { DEFAULT_LOCALE, type Locale } from "../i18n/ui";

/** Resolved media reference from getSiteSettings() */
export interface MediaReference {
	mediaId: string;
	alt?: string;
	url?: string;
}

export interface BlogSiteIdentitySettings {
	title?: string;
	tagline?: string;
	logo?: MediaReference;
	favicon?: MediaReference;
}

const DEFAULT_SITE_TITLE = "Aliance";
const DEFAULT_TAGLINES: Record<Locale, string> = {
	es: "Notas del equipo detrás de Sonderbox.",
	en: "Notes from the team behind Sonderbox.",
};

/**
 * Site title and tagline come from EmDash Settings. They are global, so the
 * tagline uses the Spanish seeded default for Spanish pages and its English
 * counterpart for English pages unless an editor has set a custom tagline.
 */
export function resolveBlogSiteIdentity(
	settings?: BlogSiteIdentitySettings,
	locale: Locale = DEFAULT_LOCALE,
) {
	const tagline = settings?.tagline?.trim();
	const isSeededDefault = !tagline || tagline === DEFAULT_TAGLINES.es;
	return {
		siteTitle: settings?.title ?? DEFAULT_SITE_TITLE,
		siteTagline: isSeededDefault ? DEFAULT_TAGLINES[locale] : tagline,
		siteLogo: settings?.logo?.url ? settings.logo : null,
	};
}
