import siteConfig from "./src/lib/config";

const config = siteConfig({
	title: "雀实如此",
	author: {
		name: "夏江伟"
	},
	description: "网络安全、AI Agent、合规与产业观察",
	copyright: {
		type: "CC BY-NC-ND 4.0",
		year: "2026"
	},
	timezone: "Asia/Shanghai",
	i18n: {
		locales: ["zh-cn", "en"],
		defaultLocale: "zh-cn"
	},
	pagination: {
		note: 10
	},
	heatmap: {
		unit: "day",
		weeks: 20
	},
	feed: {
		section: "*",
		limit: 20
	},
	latest: "*"
});

export const monolocale = Number(config.i18n.locales.length) === 1;

export default config;
