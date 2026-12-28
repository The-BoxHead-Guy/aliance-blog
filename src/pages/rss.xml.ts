import type { APIRoute } from "astro";

import { buildRssResponse } from "../utils/rss";

export const GET: APIRoute = async ({ site, url }) => {
	return buildRssResponse("es", site ?? new URL(url.origin));
};
