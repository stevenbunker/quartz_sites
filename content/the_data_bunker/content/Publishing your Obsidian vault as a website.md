---
publish: true
aliases:
  - Publish with Quartz
  - 
created: 2026-12-23 20:21
modified: 2026-12-24T06:24:36.824Z
tags:
  - Quartz
  - Obsidian
---

# Publishing your Obsidian vault as a website
A few years ago, I needed to find a new program for taking notes. Previously, I had always used OneNote as a default choice, but a new company policy prevented the use of Microsoft products. After trying a couple of alternatives, I eventually landed on [Obsidian](https://obsidian.md/) because of its extensibility and because the files are just local Markdown, so there's no vendor lock-in.

I started to think, *boy, it would be nice if I could write something here, and then it would just* be *a website...*

Enter [Quartz](https://quartz.jzhao.xyz/), a static site generator designed to convert Markdown to HTML. It's particularly capable with Obsidian's .md dialect. Now, if there's something I'd like to publish, I can simply commit the vault (or a single directory in the vault) to [Github](https://github.com/stevenbunker/quartz_sites/tree/518cd440c57c0adc994f523466bbcb7a16fe2d38/content/the_data_bunker/content).

This is the second site I've published this way, and I learned some things in the interim – in the long run, it's cleaner and simpler to manage the Quartz install and Obsidian vault in separate directories. I also don't want to manage multiple Quartz installations, so the project structure is simple:
```
obsidian/
├── vault-1/
│   ├── index.md
│   └── foo.md
├── vault-2/
│   ├── index.md
│   └── bar.md
└── quartz_sites/ # git repo
    ├── quartz/ # quartz installation
    ├── content/
    │   ├── site-1/ # files to deploy vault-1
    │   │   ├── content/ # vault-1 markdown files to be converted (ie. a copy)
    │   │   ├── static/ # favicon and other files
    │   │   ├── quartz.config.yaml
    │   │   ├── cloudflare.config.ts
    │   │   └── wrangler.config.ts
    │   └── site-2/ # files to deploy vault-2
    │       ├── content/ # vault-2 markdown files to be converted (ie. a copy)
    │       ├── static/ # favicon and other files
    │       ├── quartz.config.yaml
    │       ├── cloudflare.config.ts
    │       └── wrangler.config.ts
    └── README.md
```
The files in `site-1/content` are literal copies of the vault. You could symlink them, but if you're building from a remote git repo like Github, the smylinked files will not merge, and everything will break. Instead, to copy the files you can run this from `/quartz_sites`:
```sh
npx quartz create --template obsidian \
    --directory ./content/site-1/content \
    --source ../vault-1 \
    --strategy copy \
    --baseUrl www.site-1.com;
```
Or alternatively, use the Quartz-syncer community plugin. Once configured, the plugin can handle copying your files to your local git repo and merging them to your remote repo. I make use of other common Obsidian plugins like [Dataview](https://obsidian.wiki/plugins/dataview/), which Quartz-syncer handles while vanilla Quartz does not.

Once the .md files are copied into the content directory and merged with git, there are a couple of options for serverless static page hosting. In this case, I chose [Cloudflare Workers](https://developers.cloudflare.com/workers/). Quartz's [hosting documentation](https://developers.cloudflare.com/workers/) outlines this very well, but I had to change a couple of minor things.
```ts
// cloudflare.config.ts
import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "the-data-bunker",
		compatibilityDate: "2026-12-17",
		observability: {
			enabled: true,
		},
		domains: [
			"draft.thedatabunker.com", // The worker only applies to this subdomain
		],
	},
});
```
cloudflare.config.ts doesn't live in the root directory, so the deploy command is `cd content/the_data_bunker && npx cf deploy`, a simple enough fix. Quartz also makes it a bit annoying to update the favicon. I want everything in the `./quartz` directory to remain untouched, but you can't configure a different file path for the favicon outside of `./quartz/static`. I simply copy this over right before build with:
```sh
npx quartz plugin install \
	&& cp -a content/the_data_bunker/static/. quartz/static/ \
	&& npx quartz build \
	--directory content/the_data_bunker/content \
	--config content/the_data_bunker/quartz.config.yaml \
	--output content/the_data_bunker/public
```
In other words, the git repo always has the default Quartz favicon; the file only updates *after* Cloudflare pulls it.

And that's it! To update this website, I merely click the Obsidian-Syncer plugin icon from my Obsidian vault. 

