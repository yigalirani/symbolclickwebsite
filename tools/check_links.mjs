import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import path from "node:path";
const dist = path.resolve(process.cwd(), "dist");
function walk(dir) {
	const out = [];
	readdirSync(dir).forEach(function visit(name) {
		const full = path.join(dir, name);
		if (statSync(full).isDirectory()) {
			out.push(...walk(full));
			return;
		}
		out.push(full);
	});
	return out;
}
const all = walk(dist);
const html_files = all.filter(function is_html(file) {
	return /\.(htm|html)$/i.test(file);
});
const missing = new Map();
html_files.forEach(function scan(file) {
	const rel = path.relative(dist, file).split(path.sep).join("/");
	const html = readFileSync(file, "utf8");
	const re = /(?:href|src)\s*=\s*["']?([^"'\s>]+)["']?/gi;
	let m = re.exec(html);
	while (m) {
		const link = m[1];
		if (/^(https?:|mailto:|javascript:|data:|#)/i.test(link)) {
			m = re.exec(html);
			continue;
		}
		const clean = link.split("#")[0].split("?")[0];
		if (clean === "") {
			m = re.exec(html);
			continue;
		}
		const base = clean.startsWith("/") ? path.join(dist, clean) : path.join(path.dirname(file), clean);
		if (!existsSync(base)) {
			if (!missing.has(clean)) {
				missing.set(clean, new Set());
			}
			missing.get(clean).add(rel);
		}
		m = re.exec(html);
	}
});
missing.forEach(function report(sources, target) {
	console.log(target + "   <- " + [...sources].slice(0, 2).join(", "));
});
console.log("\ntotal missing targets: " + missing.size);
