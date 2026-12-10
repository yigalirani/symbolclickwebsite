import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
const cache = path.resolve(process.cwd(), ".cache", "assets");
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
function next_of(html) {
	const m = /<div class=toc_box_next_link><a href='([^']*)'>Next - ([^<]*)<\/a>/.exec(html);
	if (!m) {
		return "";
	}
	return m[1] + " | " + m[2];
}
const rels = walk(cache)
	.filter((f) => /\.(htm|html)$/i.test(f))
	.map((f) => path.relative(cache, f).split(path.sep).join("/"));
let mismatches = 0;
for (const rel of rels) {
	const src_html = readFileSync(path.join(cache, rel), "utf8");
	const src_next = next_of(src_html);
	if (!src_next) {
		continue;
	}
	const dist_path = path.join(dist, rel);
	let dist_next = "";
	try {
		dist_next = next_of(readFileSync(dist_path, "utf8"));
	} catch {
		dist_next = "(missing)";
	}
	if (src_next !== dist_next) {
		console.log("MISMATCH " + rel + "\n  old: " + src_next + "\n  new: " + dist_next);
		mismatches++;
	}
}
console.log("\nnext-link mismatches: " + mismatches);
