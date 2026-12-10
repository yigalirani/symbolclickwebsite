import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import MarkdownIt from "markdown-it";
interface NavNode {
	href: string;
	label: string;
	icon: string;
	children: NavNode[];
}
interface PageMeta {
	url: string;
	title: string;
	description?: string;
	keywords?: string;
	section?: string;
	wrap?: string;
	logo?: string;
	logo_style?: string;
	next?: string;
	next_label?: string;
}
interface Page {
	heading: string;
	meta: PageMeta;
	body: string;
}
interface SiteConfig {
	site_title: string;
	top_menu: { label: string; href: string }[];
	header: {
		logo: string;
		logo_alt: string;
		cart_href: string;
		cart_icon: string;
		login_href: string;
		login_label: string;
	};
	copyright: string;
}
const root = process.cwd();
const content_dir = path.join(root, "content");
const assets_dir = path.join(root, "assets");
const dist_dir = path.join(root, "dist");
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
function parse_pages(text: string): Page[] {
	const pages: Page[] = [];
	const sections = text.split(/\n(?=## )/);
	sections.forEach(function parse_section(chunk) {
		const trimmed = chunk.trim();
		if (!trimmed.startsWith("## ")) {
			return;
		}
		const lines = trimmed.split("\n");
		const heading = lines[0].slice(3).trim();
		const rest = lines.slice(1).join("\n");
		const meta_match = /```meta\n([\s\S]*?)```/.exec(rest);
		const meta: PageMeta = { url: "", title: heading };
		if (meta_match) {
			meta_match[1].split("\n").forEach(function read_line(line) {
				const idx = line.indexOf(": ");
				if (idx < 0) {
					return;
				}
				const key = line.slice(0, idx).trim();
				const value = line.slice(idx + 2).trim();
				(meta as unknown as Record<string, string>)[key] = value;
			});
		}
		const body = rest.replace(/```meta\n[\s\S]*?```/, "").trim();
		pages.push({ heading, meta, body });
	});
	return pages;
}
function rewrite_links(html: string): string {
	return html.replace(/https?:\/\/(?:www\.)?symbolclick\.com\//gi, "/");
}
function render_nav_items(nodes: NavNode[], current: string, depth: number): string {
	let out = "";
	nodes.forEach(function render_node(node) {
		const selected = node.href === current ? " class=toc_box_selected" : "";
		const icon = node.icon ? "<img alt='' src='" + node.icon + "'>" : "";
		out += "<li ><a" + selected + " href='" + node.href + "'>" + icon + "  " + node.label + "</a>\n";
		if (node.children.length > 0) {
			out += "<ul>\n" + render_nav_items(node.children, current, depth + 1) + "</ul>\n";
		}
		out += "</li>\n";
	});
	return out;
}
function render_sidebar(nav: NavNode | undefined, current: string): string {
	if (!nav) {
		return "<div class=sidebar2>&nbsp</div>";
	}
	const selected = nav.href === current ? " class=toc_box_selected" : "";
	let out = "<div class='sidebar'><div class=toc_box>\n";
	out += "<h3><a" + selected + " href='" + nav.href + "'>" + nav.label + "</a></h3>\n<ul>\n";
	out += render_nav_items(nav.children, current, 0);
	out += "</ul>\n</div></div>";
	return out;
}
function render_menu(config: SiteConfig): string {
	return config.top_menu
		.map(function render_item(item) {
			return "<a href='" + item.href + "'>" + item.label + "</a>";
		})
		.join("");
}
function render_page(page: Page, config: SiteConfig, nav: NavNode | undefined): string {
	const logo_html = page.meta.logo
		? "<img src='" + page.meta.logo + "' class='page_logo' style='" + (page.meta.logo_style || "") + "' alt=''>"
		: "";
	const next_html = page.meta.next
		? "<div class=toc_box_next_link><a href='" + page.meta.next + "'>Next - " + (page.meta.next_label || "") + "</a></div>"
		: "";
	const description = page.meta.description ? "<meta name='Description' content='" + page.meta.description + "'>\n" : "";
	const keywords = page.meta.keywords ? "<meta name='keywords' content='" + page.meta.keywords + "'>\n" : "";
	let body_html = rewrite_links(md.render(page.body));
	if (page.meta.wrap) {
		body_html = "<div class='" + page.meta.wrap + "'>" + body_html + "</div>";
	}
	const head = [
		"<!DOCTYPE html PUBLIC \"-//W3C//DTD HTML 4.01 Transitional//EN\" \"http://www.w3.org/TR/html4/loose.dtd\">",
		"<html>",
		"<head>",
		"<meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\" >",
		"<meta http-equiv=expires content=-1>",
		"<meta http-equiv=Cache-Control CONTENT=no-cache>",
		"<meta http-equiv=Pragma CONTENT=no-cache>",
		"<link rel=\"stylesheet\" href=\"/style2.css\" type=\"text/css\" media=\"screen\" >",
		"<link rel=\"stylesheet\" href=\"https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css\" integrity=\"sha384-1q8mTJOASx8j1Au+a5WDVnPi2lkFfwwEAa8hDDdjZlpLegxhjVME1fgjWPGmkzs7\" crossorigin=\"anonymous\">",
		"<script type=\"text/javascript\" src=\"/mc2/script.js\"></script>",
		description + keywords,
		"<title>" + page.meta.title + "</title>",
		"</head>",
		"<body>",
		"<div class=\"wrapper\">",
		"<div class=\"header\">",
		"<a href=" + config.header.cart_href + "><img class=shop_header_icon src=" + config.header.cart_icon + "></a>",
		logo_html,
		"<div class=\"header_login\"><div class=header_login_internal><a href='" + config.header.login_href + "'>  " + config.header.login_label + "   </a></div></div>",
		"<div class=header_logo><a href='/' ><img src='" + config.header.logo + "' alt=\"" + config.header.logo_alt + "\"></a></div>",
		"<div class=\"header_menu\">" + render_menu(config) + "</div>",
		"<div class=header_bottom></div>",
		"</div>",
		"<div class=content>",
		render_sidebar(nav, page.meta.url),
		"<div class=\"content_body\">",
		"<div id='page'><h1>" + page.heading + "</h1>" + body_html + next_html + "</div>",
		"<div class=copyright>" + config.copyright + "</div>",
		"</div>",
		"</div>",
		"</div>",
		"</body>",
		"</html>"
	];
	return head.join("\n");
}
function copy_dir(src: string, dest: string): void {
	mkdirSync(dest, { recursive: true });
	readdirSync(src).forEach(function copy_entry(name) {
		const full = path.join(src, name);
		if (statSync(full).isDirectory()) {
			copy_dir(full, path.join(dest, name));
			return;
		}
		copyFileSync(full, path.join(dest, name));
	});
}
function write_page(url: string, html: string): void {
	let rel = url.replace(/^\//, "");
	if (rel === "" || rel.endsWith("/")) {
		rel += "index.htm";
	}
	const dest = path.join(dist_dir, rel);
	mkdirSync(path.dirname(dest), { recursive: true });
	writeFileSync(dest, html, "utf8");
}
function main(): void {
	const config = JSON.parse(readFileSync(path.join(content_dir, "site.json"), "utf8")) as SiteConfig;
	const nav = JSON.parse(readFileSync(path.join(content_dir, "nav.json"), "utf8")) as Record<string, NavNode>;
	const files = ["xmlmarker.md", "numericbase.md", "pages.md"];
	const all_pages: Page[] = [];
	files.forEach(function read_file(name) {
		const text = readFileSync(path.join(content_dir, name), "utf8");
		all_pages.push(...parse_pages(text));
	});
	try {
		rmSync(dist_dir, { recursive: true, force: true });
	} catch {
		console.warn("warning: could not fully clear dist, overwriting instead");
	}
	mkdirSync(dist_dir, { recursive: true });
	all_pages.forEach(function build_page(page) {
		const nav_tree = page.meta.section ? nav[page.meta.section] : undefined;
		write_page(page.meta.url, render_page(page, config, nav_tree));
	});
	if (existsSync(assets_dir)) {
		copy_dir(assets_dir, dist_dir);
	}
	console.log("built " + all_pages.length + " pages into " + path.relative(root, dist_dir));
}
main();
