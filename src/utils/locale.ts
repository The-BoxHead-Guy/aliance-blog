import { getI18nConfig } from "emdash";
import { DEFAULT_LOCALE, type Locale } from "../i18n/ui";

/**
 * The default locale from the site's Astro `i18n` config, if it names a
 * language this runtime can format.
 */
export function getSiteLocale(): string | undefined {
	const locale = getI18nConfig()?.defaultLocale;
	if (!locale) return undefined;
	try {
		return Intl.DateTimeFormat.supportedLocalesOf(locale)[0];
	} catch {
		// Malformed tags such as "pt_BR" throw instead of matching nothing.
		return undefined;
	}
}

const DATE_FORMATS_KEY = Symbol.for("emdash:aliance-blog:date-formats");
const g = globalThis as Record<symbol, unknown>;
// eslint-disable-next-line typescript/no-unsafe-type-assertion -- globalThis singleton pattern
const dateFormats = (g[DATE_FORMATS_KEY] ??= new Map()) as Map<string, Intl.DateTimeFormat>;

const INTL_LOCALES: Record<Locale, string> = { es: "es-ES", en: "en-US" };

/** Formats a date in the given site locale (Spanish when omitted). */
export function formatDate(date: Date, month: "long" | "short", locale: Locale = DEFAULT_LOCALE): string {
	if (Number.isNaN(date.getTime())) return "Invalid Date";
	const intlLocale = INTL_LOCALES[locale] ?? INTL_LOCALES[DEFAULT_LOCALE];
	const key = `${intlLocale}:${month}`;
	let format = dateFormats.get(key);
	if (!format) {
		format = new Intl.DateTimeFormat(intlLocale, { year: "numeric", month, day: "numeric" });
		dateFormats.set(key, format);
	}
	return format.format(date);
}
