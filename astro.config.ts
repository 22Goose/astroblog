// @ts-check
import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";
import swup from "@swup/astro";
import GFM from "remark-gfm";
import ins from "remark-ins";
import mark from "remark-flexible-markers";
import CJK from "remark-cjk-friendly";
import CJKStrikethrough from "remark-cjk-friendly-gfm-strikethrough";
import math from "remark-math";
import gemoji from "remark-gemoji";
import footnote from "remark-footnotes-extra";
import { remarkExtendedTable as table, extendedTableHandlers as tableHandler } from "remark-extended-table";
import { rehypeHeadingIds as ids } from "@astrojs/markdown-remark";
import anchor from "rehype-autolink-headings";
import links from "rehype-external-links";
import katex from "rehype-katex";
import sectionize from "@hbsnow/rehype-sectionize";
import reading from "./src/lib/reading";
import siteConfig from "./site.config";

export default defineConfig({
	site: "https://example.com",
	trailingSlash: "never",
	i18n: {
		...siteConfig.i18n,
		routing: { redirectToDefaultLocale: false, prefixDefaultLocale: false }
	},
	markdown: {
		remarkPlugins: [[GFM, { singleTilde: false }], ins, mark, CJK, [CJKStrikethrough, { singleTilde: false }], math, gemoji, footnote, [table, { colspanWithEmpty: true }], reading],
		remarkRehype: {
			footnoteLabel: null,
			footnoteLabelTagName: "p",
			footnoteLabelProperties: { className: ["hidden"] },
			handlers: { ...tableHandler }
		},
		rehypePlugins: [ids, [anchor, { behavior: "wrap" }], [links, { target: "_blank", rel: ["nofollow", "noopener", "noreferrer"] }], katex, sectionize],
		smartypants: false,
		shikiConfig: { themes: { light: "github-light", dark: "dark-plus" } }
	},
	vite: {
		// @ts-expect-error
		plugins: [yaml(), tailwindcss()]
	},
	integrations: [svelte(), mdx(), sitemap(), swup({ globalInstance: true, preload: false, smoothScrolling: false, progress: true })]
});
