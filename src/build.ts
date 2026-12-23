import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import MarkdownIt from "markdown-it";
import yaml from "js-yaml";
import beautifier from "js-beautify";
const { html_beautify } = beautifier;
interface NavNode {
	href: string;
	label: string;
	icon: string;
	children: NavNode[];
}
interface Override {
	url?: string;
	title?: string;
	wrap?: string;
}
interface FileHeader {
	title_prefix?: string;
	description?: string;
	keywords?: string;
	logo?: string;
	logo_style?: string;
	base?: string;
	root?: string;
	wrap?: string;
	promo?: string;
	promo_exclude?: string[];
	overrides?: Record<string, Override>;
}
interface Page {
	heading: string;
	url: string;
	title: string;
	wrap: string;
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
const root_dir = process.cwd();
const content_dir = path.join(root_dir, "content");
const assets_dir = path.join(root_dir, "assets");
const dist_dir = path.join(root_dir, "dist");
const embed_file = path.join(root_dir, "embed.json");
const forum_url = "https://forum.symbolclick.com";
const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
function to_slug(title: string): string {
	return title
		.toLowerCase()
		.replace(/['".,:;!?()[\]{}]/g, "")
		.replace(/\s+/g, "_")
		.replace(/[^a-z0-9_/-]/g, "")
		.replace(/^_+|_+$/g, "");
}
function parse_pages(text: string, header: FileHeader): Page[] {
	const pages: Page[] = [];
	const chunks = text.split(/\n(?=## )/);
	chunks.forEach(function parse_chunk(chunk) {
		const trimmed = chunk.trim();
		if (!trimmed.startsWith("## ")) {
			return;
		}
		const index = pages.length;
		const lines = trimmed.split("\n");
		const heading = (lines[0] ?? "").slice(3).trim();
		const body = lines.slice(1).join("\n").trim();
		const override = (header.overrides && header.overrides[heading]) || {};
		const base = header.base || "/";
		const derived_url = index === 0 && header.root ? header.root : `${base + to_slug(heading)}.htm`;
		const derived_title = header.title_prefix ? `${header.title_prefix} - ${heading}` : heading;
		pages.push({
			heading,
			url: override.url || derived_url,
			title: override.title || derived_title,
			wrap: override.wrap !== undefined ? override.wrap : header.wrap || "",
			body
		});
	});
	return pages;
}
function split_header(text: string): { header: FileHeader; rest: string } {
	const match = /^```meta\n([\s\S]*?)```\n?/.exec(text);
	if (!match) {
		return { header: {}, rest: text };
	}
	const header = (yaml.load(match[1] ?? "") || {}) as FileHeader;
	return { header, rest: text.slice(match[0].length) };
}
function rewrite_links(html: string): string {
	return html.replace(/\.\.\/assets\//g, "/").replace(/https?:\/\/(?:www\.)?symbolclick\.com\//gi, "/");
}
function render_nav_items(nodes: NavNode[], current: string): string {
	let out = "";
	nodes.forEach(function render_node(node) {
		const selected = node.href === current ? " class=toc_box_selected" : "";
		const icon = node.icon ? `<img alt='' src='${node.icon}'>` : "";
		out += `<li ><a${selected} href='${node.href}'>${icon}  ${node.label}</a>\n`;
		if (node.children.length > 0) {
			out += `<ul>\n${render_nav_items(node.children, current)}</ul>\n`;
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
	out += `<h3><a${selected} href='${nav.href}'>${nav.label}</a></h3>\n<ul>\n`;
	out += render_nav_items(nav.children, current);
	out += "</ul>\n</div></div>";
	return out;
}
function render_menu(config: SiteConfig): string {
	return config.top_menu
		.map(function render_item(item) {
			return `<a href='${item.href}'>${item.label}</a>`;
		})
		.join("");
}
function load_embed_topics(): Map<string, number> {
	const topics = new Map<string, number>();
	if (!existsSync(embed_file))
		return topics;
	const raw = JSON.parse(readFileSync(embed_file, "utf8")) as Record<string, number>;
	Object.keys(raw).forEach(function add_topic(url) {
		const topic_id = raw[url];
		if (topic_id !== undefined)
			topics.set(new URL(url).pathname, topic_id);
	});
	return topics;
}
function render_embed(topic_id: number, title: string): string {
	const src = `${forum_url}/embed/comments?topic_id=${topic_id}&full_app=true`;
	const safe_title = title.replace(/"/g, "&quot;");
	return `<div class="discourse_embed" style="clear:both;margin:0 -30px">
	<iframe
		id="discourse-embed-frame"
		src="${src}"
		title="${safe_title}"
		width="100%"
		height="600"
		frameborder="0"
		scrolling="no"
		loading="lazy"
		style="width:100%;border:0;display:block;height:600px;overflow:hidden"
	></iframe>
</div>
<script>
	(function(){
		var frame=document.getElementById("discourse-embed-frame");
		if(!frame)return;
		var recenter_until=0;
		function center_frame(){
			var rect=frame.getBoundingClientRect();
			window.scrollTo(0,window.scrollY+rect.top+rect.height/2-window.innerHeight/2);
		}
		window.addEventListener("blur",function(){
			window.setTimeout(function(){
				if(document.activeElement!==frame)return;
				recenter_until=Date.now()+6000;
				center_frame();
			},150);
		});
		window.addEventListener("message",function(event){
			if(event.origin!=="${forum_url}"||!event.data)return;
			if(event.data.type==="discourse-resize"&&event.data.height){
				frame.style.height=event.data.height+"px";
				if(Date.now()<recenter_until)center_frame();
				return;
			}
			if(event.data.type==="discourse-scroll"&&event.data.top){
				var rect=frame.getBoundingClientRect();
				window.scrollTo(0,window.scrollY+rect.top+event.data.top);
			}
		});
	})();
</script>`;
}
function render_page(page: Page, header: FileHeader, config: SiteConfig, nav: NavNode | undefined, next: { url: string; label: string } | undefined, embed_topic_id: number | undefined): string {
	const logo_html = header.logo
		? `<img
			src='${header.logo}'
			class='page_logo'
			style='${header.logo_style || ""}'
			alt=''
		>`
		: "";
	const next_html = next
		? `<div class=toc_box_next_link>
			<a href='${next.url}'>Next - ${next.label}</a>
		</div>`
		: "";
	const description = header.description
		? `<meta
			name='Description'
			content='${header.description}'
		>\n`
		: "";
	const keywords = header.keywords
		? `<meta
			name='keywords'
			content='${header.keywords}'
		>\n`
		: "";
	let body_html = rewrite_links(md.render(page.body));
	if (page.wrap) {
		body_html = `<div class='${page.wrap}'>${body_html}</div>`;
	}
	const promo_excluded = header.promo_exclude !== undefined && header.promo_exclude.indexOf(page.heading) >= 0;
	const promo_html = header.promo && !promo_excluded ? rewrite_links(header.promo) : "";
	const embed_html = embed_topic_id !== undefined ? render_embed(embed_topic_id, page.heading) : "";
	const page_block = `<div id='page'>
	<h1>${page.heading}</h1>
	${promo_html}
	${body_html}
	${next_html}
</div>`;
	const copyright_html = `<div class=copyright>${config.copyright}</div>`;
	const content_body_html = embed_html
		? `<div class="content_body">
			${page_block}
		</div>
		${embed_html}
		${copyright_html}`
		: `<div class="content_body">
			${page_block}
			${copyright_html}
		</div>`;
	return html_beautify(
		`<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<html>
	<head>
		<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" >
		<meta http-equiv=expires content=-1>
		<meta http-equiv=Cache-Control CONTENT=no-cache>
		<meta http-equiv=Pragma CONTENT=no-cache>
		<link rel="stylesheet" href="/style2.css" type="text/css" media="screen" >
		<link
			rel="stylesheet"
			href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css"
			integrity="sha384-1q8mTJOASx8j1Au+a5WDVnPi2lkFfwwEAa8hDDdjZlpLegxhjVME1fgjWPGmkzs7"
			crossorigin="anonymous"
		>
		${description}${keywords}
		<title>${page.title}</title>
	</head>
	<body>
		<div class="wrapper">
			<div class="header">
				<a href=${config.header.cart_href}>
					<img
						class=shop_header_icon
						src=${config.header.cart_icon}
					>
				</a>
				${logo_html}
				<div class="header_login">
					<div class=header_login_internal>
						<a href='${config.header.login_href}'>  ${config.header.login_label}   </a>
					</div>
				</div>
				<div class=header_logo>
					<a href='/' ><img
						src='${config.header.logo}'
						alt="${config.header.logo_alt}"
					></a>
				</div>
				<div class="header_menu">${render_menu(config)}</div>
				<div class=header_bottom></div>
			</div>
			<div class=content>
				${render_sidebar(nav, page.url)}
				${content_body_html}
			</div>
		</div>
	</body>
</html>`,
		{ indent_size: 2, end_with_newline: true }
	);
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
function build_nav_index(nav: Record<string, NavNode>): { order: string[]; labels: Map<string, string>; section_of: Map<string, string> } {
	const order: string[] = [];
	const labels = new Map<string, string>();
	const section_of = new Map<string, string>();
	function walk(node: NavNode, section_href: string): void {
		if (node.href && !labels.has(node.href)) {
			order.push(node.href);
			labels.set(node.href, node.label);
			section_of.set(node.href, section_href);
		}
		node.children.forEach(function walk_child(child) {
			walk(child, section_href);
		});
	}
	Object.keys(nav).forEach(function walk_section(href) {
		const node = nav[href];
		if (!node)
			return;
		walk(node, href);
	});
	return { order, labels, section_of };
}
function main(): void {
	const config = JSON.parse(readFileSync(path.join(content_dir, "site.json"), "utf8")) as SiteConfig;
	const nav = JSON.parse(readFileSync(path.join(content_dir, "nav.json"), "utf8")) as Record<string, NavNode>;
	const nav_index = build_nav_index(nav);
	const embed_topics = load_embed_topics();
	const files = ["xmlmarker.md", "numericbase.md", "pages.md"];
	const all_pages: { page: Page; header: FileHeader }[] = [];
	files.forEach(function read_file(name) {
		const text = readFileSync(path.join(content_dir, name), "utf8");
		const { header, rest } = split_header(text);
		parse_pages(rest, header).forEach(function collect(page) {
			all_pages.push({ page, header });
		});
	});
	try {
		rmSync(dist_dir, { recursive: true, force: true });
	} catch {
		console.warn("warning: could not fully clear dist, overwriting instead");
	}
	mkdirSync(dist_dir, { recursive: true });
	all_pages.forEach(function build_entry(entry) {
		const { page, header } = entry;
		const section_href = nav_index.section_of.get(page.url);
		const nav_tree = section_href ? nav[section_href] : undefined;
		const position = nav_index.order.indexOf(page.url);
		const next_url = position >= 0 && position + 1 < nav_index.order.length ? nav_index.order[position + 1] : "";
		const next = next_url ? { url: next_url, label: nav_index.labels.get(next_url) || "" } : undefined;
		write_page(page.url, render_page(page, header, config, nav_tree, next, embed_topics.get(page.url)));
	});
	if (existsSync(assets_dir)) {
		copy_dir(assets_dir, dist_dir);
	}
	console.log(`built ${all_pages.length} pages into ${path.relative(root_dir, dist_dir)}`);
}
main();
