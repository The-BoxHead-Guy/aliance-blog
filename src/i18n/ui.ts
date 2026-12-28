/**
 * Public site locale helpers and UI strings.
 *
 * Spanish ("es") is the default locale and lives at the site root; English
 * ("en") lives under "/en/". The EmDash admin panel is not affected by this
 * file and always speaks English.
 */

export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

export function isLocale(value: unknown): value is Locale {
	return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Locale for the current request, read from Astro's i18n routing. */
export function getLocale(astro: { currentLocale?: string }): Locale {
	return isLocale(astro.currentLocale) ? astro.currentLocale : DEFAULT_LOCALE;
}

/** Prefix a site-relative path ("/posts") with the locale's URL space. */
export function localizePath(locale: Locale, path: string): string {
	const normalized = path.startsWith("/") ? path : `/${path}`;
	if (locale === DEFAULT_LOCALE) return normalized;
	if (normalized === "/") return `/${locale}/`;
	if (normalized.startsWith(`/${locale}/`) || normalized === `/${locale}`) return normalized;
	return `/${locale}${normalized}`;
}

/** Path of the same page in the other locale (used for non-content routes). */
export function alternatePath(pathname: string, target: Locale): string {
	const withoutLocale = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
	return localizePath(target, withoutLocale);
}

const es = {
	skipToContent: "Saltar al contenido",
	mainNav: "Principal",
	searchSite: "Buscar en el sitio",
	search: "Buscar",
	searchPlaceholder: "Buscar…",
	home: "Inicio",
	rssFeed: "Feed RSS",
	admin: "Admin",
	navigate: "Navegar",
	connect: "Conectar",
	language: "Idioma",
	colorTheme: "Tema de color",
	light: "Claro",
	dark: "Oscuro",
	system: "Sistema",
	poweredBy: "Funciona con",
	brandCredit: "Aliance es el equipo detrás de Sonderbox.",
	readArticle: "Leer artículo",
	minRead: (minutes: number) => `${minutes} min de lectura`,
	untitled: "Sin título",
	homeNoPostsTitle: "Todavía no hay artículos",
	homeNoPostsText: "El primer artículo aparecerá aquí en cuanto se publique.",
	homeCreatePost: "Crear un artículo",
	latestPosts: "Últimos artículos",
	viewAll: "Ver todos",
	viewAllPosts: "Ver todos los artículos",
	postsEyebrow: "Archivo",
	postsTitle: "Todos los artículos",
	postsDescription: "Explora todos los artículos del blog",
	postsLead: "Cada artículo, del más reciente al más antiguo.",
	noMorePosts: "No hay más artículos",
	noPostsYet: "Todavía no hay artículos",
	endOfArchive: "Has llegado al final del archivo.",
	postsWillAppear: "Los artículos publicados aparecerán aquí.",
	firstPage: "Primera página",
	nextPage: "Página siguiente",
	pagination: "Paginación",
	backToFirstPage: "Volver a la primera página",
	browseAllPosts: "Ver todos los artículos",
	allPosts: "Todos los artículos",
	author: "Autor",
	authors: "Autores",
	published: "Publicado",
	readingTime: "Tiempo de lectura",
	onThisPage: "En esta página",
	moreFromBlog: "Más del blog",
	continueReading: "Seguir leyendo",
	discussion: "Comentarios",
	tags: "Etiquetas",
	searchPageTitle: "Buscar",
	searchDescription: "Busca entre los artículos del blog",
	searchHeading: "¿Qué estás buscando?",
	searchLabel: "Buscar artículos",
	searchHint: "Busca en títulos y en el texto completo. ¿No sabes por dónde empezar?",
	searchHintLink: "Explora todos los artículos",
	searchUnavailableTitle: "La búsqueda no está disponible en este momento",
	searchUnavailableText: "Vuelve a intentarlo más tarde.",
	topResults: (count: number) => `Mejores ${count} resultados`,
	resultCount: (count: number) => `${count} ${count === 1 ? "resultado" : "resultados"}`,
	resultsFor: (query: string) => `para «${query}»`,
	noResultsFor: (query: string) => `No hay resultados para «${query}»`,
	noResultsHint:
		"Revisa la ortografía, prueba con menos palabras o distintas, o explora todos los artículos.",
	postsFiledUnder: (label: string) => `Artículos publicados en ${label}, del más reciente al más antiguo.`,
	categoryEyebrow: "Categoría",
	categoryPageTitle: (label: string) => `${label} — artículos`,
	categoryDescription: (label: string) => `Todos los artículos de ${label}`,
	nothingHereYet: "Aquí todavía no hay nada",
	pastLastPost: "Esta página está más allá del último artículo.",
	noCategoryPosts: (label: string) => `Todavía no hay artículos en ${label}.`,
	tagEyebrow: "Etiqueta",
	tagPageTitle: (label: string) => `Artículos etiquetados «${label}»`,
	tagDescription: (label: string) => `Todos los artículos etiquetados con ${label}`,
	postsTagged: (label: string) => `Artículos etiquetados con ${label}, del más reciente al más antiguo.`,
	noTagPosts: (label: string) => `Todavía no hay artículos etiquetados con ${label}.`,
	notFoundTitle: "Página no encontrada",
	notFoundError: "Error 404",
	notFoundLead: "La página que buscas no existe o puede que se haya movido.",
	goHome: "Ir al inicio",
	browsePosts: "Ver artículos",
	searchPostsLabel: "Buscar artículos",
	orSearchPosts: "O busca artículos",
	closeMenu: "Cerrar menú",
	openMenu: "Abrir menú",
	notTranslated: "Este contenido solo está disponible en español.",
	readingTimeMin: (minutes: number) => `${minutes} min`,
} as const;

type Dictionary = {
	[K in keyof typeof es]: (typeof es)[K] extends (...args: infer A) => string
		? (...args: A) => string
		: string;
};

const en: Dictionary = {
	skipToContent: "Skip to content",
	mainNav: "Main",
	searchSite: "Search the site",
	search: "Search",
	searchPlaceholder: "Search…",
	home: "Home",
	rssFeed: "RSS feed",
	admin: "Admin",
	navigate: "Navigate",
	connect: "Connect",
	language: "Language",
	colorTheme: "Color theme",
	light: "Light",
	dark: "Dark",
	system: "System",
	poweredBy: "Powered by",
	brandCredit: "Aliance is the team behind Sonderbox.",
	readArticle: "Read article",
	minRead: (minutes: number) => `${minutes} min read`,
	untitled: "Untitled",
	homeNoPostsTitle: "No posts yet",
	homeNoPostsText: "The first post will appear here as soon as it is published.",
	homeCreatePost: "Create a post",
	latestPosts: "Latest posts",
	viewAll: "View all",
	viewAllPosts: "View all posts",
	postsEyebrow: "Archive",
	postsTitle: "All posts",
	postsDescription: "Browse every post on the blog",
	postsLead: "Every post, newest first.",
	noMorePosts: "No more posts",
	noPostsYet: "No posts yet",
	endOfArchive: "You have reached the end of the archive.",
	postsWillAppear: "Published posts will show up here.",
	firstPage: "First page",
	nextPage: "Next page",
	pagination: "Pagination",
	backToFirstPage: "Back to the first page",
	browseAllPosts: "Browse all posts",
	allPosts: "All posts",
	author: "Author",
	authors: "Authors",
	published: "Published",
	readingTime: "Reading time",
	onThisPage: "On this page",
	moreFromBlog: "More from the blog",
	continueReading: "Continue reading",
	discussion: "Discussion",
	tags: "Tags",
	searchPageTitle: "Search",
	searchDescription: "Search the blog's posts",
	searchHeading: "What are you looking for?",
	searchLabel: "Search posts",
	searchHint: "Searches post titles and full text. Not sure where to start?",
	searchHintLink: "Browse all posts",
	searchUnavailableTitle: "Search isn't available right now",
	searchUnavailableText: "Please try again later.",
	topResults: (count: number) => `Top ${count} results`,
	resultCount: (count: number) => `${count} ${count === 1 ? "result" : "results"}`,
	resultsFor: (query: string) => `for “${query}”`,
	noResultsFor: (query: string) => `No results for “${query}”`,
	noResultsHint: "Check the spelling, try fewer or different words, or browse every post instead.",
	postsFiledUnder: (label: string) => `Posts filed under ${label}, newest first.`,
	categoryEyebrow: "Category",
	categoryPageTitle: (label: string) => `${label} posts`,
	categoryDescription: (label: string) => `All posts in ${label}`,
	nothingHereYet: "Nothing here yet",
	pastLastPost: "This page is past the last post.",
	noCategoryPosts: (label: string) => `No posts have been filed under ${label} so far.`,
	tagEyebrow: "Tag",
	tagPageTitle: (label: string) => `Posts tagged “${label}”`,
	tagDescription: (label: string) => `All posts tagged with ${label}`,
	postsTagged: (label: string) => `Posts tagged ${label}, newest first.`,
	noTagPosts: (label: string) => `No posts have been tagged ${label} so far.`,
	notFoundTitle: "Page not found",
	notFoundError: "Error 404",
	notFoundLead: "The page you’re looking for doesn’t exist or may have moved.",
	goHome: "Go home",
	browsePosts: "Browse posts",
	searchPostsLabel: "Search posts",
	orSearchPosts: "Or search posts",
	closeMenu: "Close menu",
	openMenu: "Open menu",
	notTranslated: "This content is only available in Spanish.",
	readingTimeMin: (minutes: number) => `${minutes} min`,
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function useTranslations(locale: Locale): Dictionary {
	return dictionaries[locale] ?? es;
}

export type { Dictionary };
