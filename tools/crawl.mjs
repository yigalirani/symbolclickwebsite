import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ORIGIN = "http://symbolclick.com";
const ROOT = path.resolve(process.cwd(), ".cache");
const PAGES_DIR = path.join(ROOT, "pages");
const ASSETS_DIR = path.join(ROOT, "assets");

function normalize_url(raw, base) {
	const url = new URL(raw, base);
	return url;
}

function is_internal(url) {
	return url.hostname === "symbolclick.com" || url.hostname === "www.symbolclick.com";
}

function local_path_for_url(url) {
	let pathname = decodeURIComponent(url.pathname);
	if (pathname.endsWith("/")) {
		pathname += "index.htm";
	}
	if (pathname === "") {
		pathname = "/index.htm";
	}
	return pathname.replace(/^\//, "");
}

async function fetch_bytes(url) {
	const res = await fetch(url, { redirect: "follow" });
	if (!res.ok) {
		throw new Error(`HTTP ${res.status}`);
	}
	const buffer = Buffer.from(await res.arrayBuffer());
	return { buffer, content_type: res.headers.get("content-type") || "", final_url: res.url };
}

function extract_links(html, base) {
	const links = new Set();
	const re = /(?:href|src)\s*=\s*["']?([^"'\s>]+)["']?/gi;
	let match = re.exec(html);
	while (match) {
		const candidate = match[1].trim();
		if (
			candidate &&
			!candidate.startsWith("#") &&
			!candidate.startsWith("mailto:") &&
			!candidate.startsWith("javascript:") &&
			!candidate.startsWith("data:")
		) {
			try {
				links.add(normalize_url(candidate, base).href);
			} catch {}
		}
		match = re.exec(html);
	}
	return [...links];
}

async function main() {
	await mkdir(PAGES_DIR, { recursive: true });
	await mkdir(ASSETS_DIR, { recursive: true });
	const start = [`${ORIGIN}/index.htm`, `${ORIGIN}/products.htm`, `${ORIGIN}/about.htm`, `${ORIGIN}/numericbase/spreadsheet.htm`];
	const seen = new Set();
	const queue = [...start];
	const page_report = [];
	const asset_report = [];
	while (queue.length > 0) {
		const current = queue.shift();
		if (seen.has(current)) {
			continue;
		}
		seen.add(current);
		const url = new URL(current);
		const local = local_path_for_url(url);
		const is_html = /\.(htm|html)$/i.test(url.pathname) || url.pathname.endsWith("/");
		try {
			const { buffer, content_type, final_url } = await fetch_bytes(current);
			const dest = path.join(ASSETS_DIR, local);
			await mkdir(path.dirname(dest), { recursive: true });
			await writeFile(dest, buffer);
			if (is_html || content_type.includes("text/html")) {
				page_report.push({ url: current, local, bytes: buffer.length });
				const html = buffer.toString("utf8");
				const found = extract_links(html, final_url);
				found.forEach(function add_link(link) {
					if (seen.has(link)) {
						return;
					}
					const parsed = new URL(link);
					if (is_internal(parsed)) {
						queue.push(link);
					}
				});
			} else {
				asset_report.push({ url: current, local, bytes: buffer.length, content_type });
			}
			console.log(`OK   ${local}  ${buffer.length}b`);
		} catch (err) {
			console.log(`FAIL ${current}  ${err.message}`);
		}
	}
	await writeFile(path.join(ROOT, "pages.json"), JSON.stringify(page_report, null, 2));
	await writeFile(path.join(ROOT, "assets.json"), JSON.stringify(asset_report, null, 2));
	console.log(`\nPages: ${page_report.length}, Assets: ${asset_report.length}, Total fetched: ${seen.size}`);
}

main();
