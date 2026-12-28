import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	worker: {
		name: "aliance-blog",
		compatibilityDate: "2026-02-24",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/worker.ts",
		// Production domain (must be an active zone in the same Cloudflare
		// account). Passkeys and canonical URLs bind to this origin, so it is
		// also provided to EmDash as EMDASH_SITE_URL below.
		domains: ["blog.sonderbox.cloud"],
		// Site imports and exports need Workers Paid; Free's 10 ms CPU limit is unsuitable for media hashing.
		// For larger transfers, optionally set a higher CPU limit and redeploy after changing the plan or setting.
		// limits: {
		// 	cpuMs: 300000,
		// },
		triggers: [
			triggers.scheduled({
				schedule: "* * * * *",
			}),
		],
		env: {
			EMDASH_SITE_URL: bindings.text("https://blog.sonderbox.cloud"),
			DB: bindings.d1({
				name: "aliance-blog",
			}),
			MEDIA: bindings.r2({
				name: "aliance-blog-media",
			}),
			EMDASH_ROOMS: bindings.durableObject({
				worker: "aliance-blog",
				exportName: "EmDashRoom",
			}),
			// Sandboxed plugins require Worker Loader, available on Workers paid plans. Uncomment to enable:
			// LOADER: bindings.workerLoader(),
		},
		exports: {
			EmDashRoom: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
