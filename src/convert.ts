import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, rmSync } from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import TurndownService from "turndown";
import yaml from "js-yaml";
interface NavNode {
	href: string;
	label: string;
	icon: string;
	children: NavNode[];
}
interface PageMeta {
	url: string;
	title: string;
	heading: string;
	description: string;
	keywords: string;
	section: string;
	logo: string;
	logo_style: string;
	next: string;
	next_label: string;
	wrap: string;
	promo: string;
}
const cache_assets = path.resolve(process.cwd(), ".cache", "assets");
const content_dir = path.resolve(process.cwd(), "content");
const assets_dir = path.resolve(process.cwd(), "assets");
function walk_files(dir: string): string[] {
	const out: string[] = [];
	readdirSync(dir).forEach(function visit(name) {
		const full = path.join(dir, name);
		if (statSync(full).isDirectory()) {
			out.push(...walk_files(full));
		} else {
			out.push(full);
		}
	});
	return out;
}
function collapse(text: string): string {
	return text.replace(/\s+/g, " ").trim();
}
function meta_content($: cheerio.CheerioAPI, name: string): string {
	let result = "";
	$("meta").each(function read_meta() {
		const key = ($(this).attr("name") || "").toLowerCase();
		if (key === name) {
			result = collapse($(this).attr("content") || "");
		}
	});
	return result;
}
function make_turndown(): TurndownService {
	const td = new TurndownService({
		headingStyle: "atx",
		codeBlockStyle: "fenced",
		bulletListMarker: "-",
		emDelimiter: "*",
		strongDelimiter: "**"
	});
	td.keep(["table", "map", "area", "iframe"]);
	td.addRule("raw_img", {
		filter: "img",
		replacement: function keep_img(_content, node) {
			return (node as unknown as { outerHTML: string }).outerHTML;
		}
	});
	td.addRule("raw_block", {
		filter: function is_raw_block(node) {
			if (node.nodeName.toLowerCase() !== "div") {
				return false;
			}
			const cls = (node.getAttribute("class") || "").split(/\s+/);
			return (
				cls.indexOf("code") >= 0 ||
				cls.indexOf("promo") >= 0 ||
				cls.indexOf("warning") >= 0 ||
				cls.indexOf("error") >= 0
			);
		},
		replacement: function keep_block(_content, node) {
			return `\n\n${(node as unknown as { outerHTML: string }).outerHTML}\n\n`;
		}
	});
	return td;
}
function dir_of(url: string): string {
	const idx = url.lastIndexOf("/");
	return idx < 0 ? "/" : url.slice(0, idx + 1);
}
function extract_page(html: string, url: string): PageMeta & { body: string } {
	const $ = cheerio.load(html);
	const title = collapse($("title").text());
	const description = meta_content($, "description");
	const keywords = meta_content($, "keywords");
	const section_a = $(".toc_box h3 a").first();
	const section = section_a.length > 0 ? section_a.attr("href") || "" : "";
	const logo_img = $(".page_logo").first();
	const logo = logo_img.length > 0 ? logo_img.attr("src") || "" : "";
	const logo_style = logo_img.length > 0 ? logo_img.attr("style") || "" : "";
	const page = $("#page").first();
	const has_page = page.length > 0;
	const next_a = page.find(".toc_box_next_link a").first();
	const next = next_a.length > 0 ? next_a.attr("href") || "" : "";
	const next_label = next_a.length > 0 ? collapse(next_a.text()).replace(/^Next\s*-\s*/, "") : "";
	const wrap = page.find("div.textile").length > 0 ? "textile" : page.find("div.buy").length > 0 ? "buy" : "";
	const clone = has_page ? page.clone() : $("body").clone();
	clone.find(".comment_line, .comment, .toc_box_next_link, .copyright").remove();
	clone.find("a[href*='user.php']").remove();
	clone.find("script, style").remove();
	const promo_el = clone.find("div.promo").first();
	const promo = promo_el.length > 0 ? collapse($.html(promo_el)).replace(/> </g, "><") : "";
	promo_el.remove();
	const page_dir = dir_of(url);
	clone.find("img").each(function rewrite_img() {
		const el = $(this);
		let src = el.attr("src") || "";
		if (!src || /^(data:|mailto:|\/\/)/i.test(src)) {
			return;
		}
		src = src.replace(/^https?:\/\/(?:www\.)?symbolclick\.com/i, "");
		if (/^https?:/i.test(src)) {
			return;
		}
		const root_rel = src.startsWith("/") ? src : page_dir + src;
		el.attr("src", `../assets${root_rel.replace(/\/\.\//g, "/")}`);
	});
	const heading_el = clone.find("h1").first();
	const heading = heading_el.length > 0 ? collapse(heading_el.text()) : title;
	heading_el.remove();
	const code_blocks: string[] = [];
	clone.find("div.code, pre").each(function protect_code() {
		const el = $(this);
		const token = `RAWCODETOKEN${code_blocks.length}ENDTOKEN`;
		code_blocks.push($.html(el));
		el.replaceWith(token);
	});
	const md = make_turndown()
		.turndown(clone.html() || "")
		.replace(/RAWCODETOKEN(\d+)ENDTOKEN/g, function restore_code(_match, index) {
			return `\n\n${code_blocks[Number(index)]}\n\n`;
		})
		.replace(/\n{3,}/g, "\n\n")
		.trim();
	return {
		url,
		title,
		heading,
		description,
		keywords,
		section,
		logo,
		logo_style,
		next,
		next_label,
		wrap,
		promo,
		body: md
	};
}
function parse_ul($: cheerio.CheerioAPI, ul: cheerio.Cheerio<never>): NavNode[] {
	const nodes: NavNode[] = [];
	ul.children("li").each(function read_li() {
		const li = $(this);
		const a = li.children("a").first();
		if (a.length === 0) {
			return;
		}
		const child_ul = li.children("ul").first();
		const node: NavNode = {
			href: a.attr("href") || "",
			label: collapse(a.text()),
			icon: a.find("img").attr("src") || "",
			children: child_ul.length > 0 ? parse_ul($, child_ul as cheerio.Cheerio<never>) : []
		};
		nodes.push(node);
	});
	return nodes;
}
function parse_nav_section(html: string): NavNode | undefined {
	const $ = cheerio.load(html);
	const box = $(".toc_box").first();
	if (box.length === 0) {
		return undefined;
	}
	const h3 = box.find("h3 a").first();
	const ul = box.children("ul").first();
	return {
		href: h3.attr("href") || "",
		label: collapse(h3.text()),
		icon: "",
		children: ul.length > 0 ? parse_ul($, ul as cheerio.Cheerio<never>) : []
	};
}
function merge_nav(target: NavNode, source: NavNode): void {
	const map = new Map<string, NavNode>();
	target.children.forEach(function add_existing(child) {
		map.set(child.href, child);
	});
	source.children.forEach(function merge_child(child) {
		const existing = map.get(child.href);
		if (existing) {
			merge_nav(existing, child);
			return;
		}
		target.children.push(child);
		map.set(child.href, child);
	});
}
function flatten(node: NavNode, out: string[]): void {
	if (node.href) {
		out.push(node.href);
	}
	node.children.forEach(function walk(child) {
		flatten(child, out);
	});
}
function classify(url: string, section: string): string {
	if (url.startsWith("/numericbase/")) {
		return "numericbase";
	}
	if (section === "/index.htm" || /^\/xmlmarker/i.test(url)) {
		return "xmlmarker";
	}
	return "pages";
}
function to_slug(title: string): string {
	return title
		.toLowerCase()
		.replace(/['".,:;!?()[\]{}]/g, "")
		.replace(/\s+/g, "_")
		.replace(/[^a-z0-9_/-]/g, "")
		.replace(/^_+|_+$/g, "");
}
function most_common(values: string[]): string {
	const counts = new Map<string, number>();
	values.forEach(function count(value) {
		counts.set(value, (counts.get(value) || 0) + 1);
	});
	let best = "";
	let best_count = 0;
	counts.forEach(function consider(count, value) {
		if (count > best_count) {
			best = value;
			best_count = count;
		}
	});
	return best;
}
function derive_prefix(pages: (PageMeta & { body: string })[]): string {
	const candidates = pages.map(function candidate(page) {
		const suffix = ` - ${page.heading}`;
		if (page.title.endsWith(suffix)) {
			return page.title.slice(0, page.title.length - suffix.length);
		}
		return "";
	});
	return most_common(candidates);
}
function render_file(pages: (PageMeta & { body: string })[]): string {
	const base = most_common(pages.map(function get_base(page) { return dir_of(page.url); })) || "/";
	const root = pages[0]?.url ?? "/";
	const title_prefix = derive_prefix(pages);
	const header: Record<string, unknown> = {};
	if (title_prefix) {
		header.title_prefix = title_prefix;
	}
	const description = most_common(pages.map(function get_desc(page) { return page.description; }));
	if (description) {
		header.description = description;
	}
	const keywords = most_common(pages.map(function get_keys(page) { return page.keywords; }));
	if (keywords) {
		header.keywords = keywords;
	}
	const logo = most_common(pages.map(function get_logo(page) { return page.logo; }));
	if (logo) {
		header.logo = logo;
	}
	const logo_style = most_common(pages.map(function get_style(page) { return page.logo_style; }));
	if (logo_style) {
		header.logo_style = logo_style;
	}
	header.base = base;
	header.root = root;
	const file_wrap = most_common(pages.map(function get_wrap(page) { return page.wrap; }));
	if (file_wrap) {
		header.wrap = file_wrap;
	}
	const file_promo = most_common(pages.map(function get_promo(page) { return page.promo; }));
	if (file_promo) {
		header.promo = file_promo;
		const promo_exclude = pages
			.filter(function without_promo(page) {
				return page.promo !== file_promo;
			})
			.map(function heading_of(page) {
				return page.heading;
			});
		if (promo_exclude.length > 0) {
			header.promo_exclude = promo_exclude;
		}
	}
	const overrides: Record<string, Record<string, string>> = {};
	pages.forEach(function find_override(page, index) {
		const derived_url = index === 0 ? root : `${base + to_slug(page.heading)}.htm`;
		const derived_title = title_prefix ? `${title_prefix} - ${page.heading}` : page.heading;
		const override: Record<string, string> = {};
		if (page.url !== derived_url) {
			override.url = page.url;
		}
		if (page.title !== derived_title) {
			override.title = page.title;
		}
		if (page.wrap !== file_wrap && /<table[\s>]/i.test(page.body)) {
			override.wrap = page.wrap;
		}
		if (Object.keys(override).length > 0) {
			overrides[page.heading] = override;
		}
	});
	if (Object.keys(overrides).length > 0) {
		header.overrides = overrides;
	}
	let text = `\`\`\`meta\n${yaml.dump(header, { lineWidth: -1 })}\`\`\`\n\n`;
	text += pages
		.map(function render_page(page) {
			return `## ${page.heading}\n\n${page.body}\n`;
		})
		.join("\n");
	return text;
}
function main(): void {
	const files = walk_files(cache_assets).filter(function is_html(file) {
		return /\.(htm|html)$/i.test(file);
	});
	const pages: (PageMeta & { body: string })[] = [];
	const navs = new Map<string, NavNode>();
	files.forEach(function convert_file(file) {
		const url = `/${path.relative(cache_assets, file).split(path.sep).join("/")}`;
		const html = readFileSync(file, "utf8");
		const parsed = extract_page(html, url);
		pages.push(parsed);
		const nav = parse_nav_section(html);
		if (!nav) {
			return;
		}
		const existing = navs.get(nav.href);
		if (existing) {
			merge_nav(existing, nav);
			return;
		}
		navs.set(nav.href, nav);
	});
	mkdirSync(content_dir, { recursive: true });
	const groups: Record<string, (PageMeta & { body: string })[]> = { xmlmarker: [], numericbase: [], pages: [] };
	pages.forEach(function group_page(page) {
		const group = groups[classify(page.url, page.section)];
		if (group)
			group.push(page);
	});
	const order_map = new Map<string, number>();
	const order: string[] = [];
	const xml_nav = navs.get("/index.htm");
	const num_nav = navs.get("/numericbase/spreadsheet.htm");
	if (xml_nav) {
		flatten(xml_nav, order);
	}
	if (num_nav) {
		flatten(num_nav, order);
	}
	order.forEach(function add_order(href, index) {
		order_map.set(href, index);
	});
	function sort_group(list: (PageMeta & { body: string })[]): void {
		list.sort(function compare(a, b) {
			const ai = order_map.has(a.url) ? order_map.get(a.url)! : 1000;
			const bi = order_map.has(b.url) ? order_map.get(b.url)! : 1000;
			if (ai !== bi) {
				return ai - bi;
			}
			return a.url < b.url ? -1 : 1;
		});
	}
	sort_group(groups.xmlmarker!);
	sort_group(groups.numericbase!);
	sort_group(groups.pages!);
	Object.keys(groups).forEach(function write_group(name) {
		const group = groups[name];
		if (!group)
			return;
		writeFileSync(path.join(content_dir, `${name}.md`), render_file(group), "utf8");
	});
	const nav_out: Record<string, NavNode> = {};
	navs.forEach(function put_nav(node, href) {
		nav_out[href] = node;
	});
	writeFileSync(path.join(content_dir, "nav.json"), JSON.stringify(nav_out, null, "\t"), "utf8");
	mkdirSync(assets_dir, { recursive: true });
	rmSync(assets_dir, { recursive: true, force: true });
	walk_files(cache_assets).forEach(function copy_asset(file) {
		if (/\.(htm|html|php)$/i.test(file)) {
			return;
		}
		const rel = path.relative(cache_assets, file);
		const dest = path.join(assets_dir, rel);
		mkdirSync(path.dirname(dest), { recursive: true });
		copyFileSync(file, dest);
	});
	console.log(`converted ${pages.length} pages into 3 markdown files`);
}
main();
