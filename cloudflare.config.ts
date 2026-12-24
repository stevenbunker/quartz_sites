import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    "name": "the-data-bunker",
    "compatibilityDate": "2026-12-17",
    "observability": {
      "enabled": true
    },
    "assets": {
      "notFoundHandling": "404-page"
    }
  }
} satisfies CloudflareConfig;
