import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(process.cwd(), ".cache", "assets");

async function walk(dir) {
	const entries = await readdir(dir, { withFileTypes: true });
	const out = [];
	for (const entry of entries) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...(await walk(full)));
		} else if (/\.(htm|html)$/i.test(entry.name)) {
			out.push(full);
		}
	}
	return out;
}

const files = await walk(ROOT);
const rows = [];
for (const file of files) {
	const html = await readFile(file, "utf8");
	const rel = path.relative(ROOT, file).split(path.sep).join("/");
	const h3 = /<div class=toc_box>\s*<h3><a[^>]*>([^<]*)<\/a>/.exec(html);
	const section = h3 ? h3[1].trim() : "(no-tocbox)";
	const sidebar2 = html.includes("sidebar2") ? "sidebar2" : "";
	const title = /<title>([^<]*)<\/title>/.exec(html);
	rows.push([rel, section, sidebar2, title ? title[1] : ""].join("\t"));
}
rows.sort();
console.log(rows.join("\n"));
