import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "the-data-bunker",
		compatibilityDate: "2026-12-17",
		observability: {
			enabled: true,
		},
		domains: [
			"draft.thedatabunker.com",
		],
	},
});
