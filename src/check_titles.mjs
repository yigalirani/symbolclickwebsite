import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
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
function title_of(html) {
	const m = /<title>([^<]*)<\/title>/i.exec(html);
	return m ? m[1].trim() : "(none)";
}
const rels = walk(cache)
	.filter((f) => /\.(htm|html)$/i.test(f))
	.map((f) => path.relative(cache, f).split(path.sep).join("/"));
let bad = 0;
for (const rel of rels) {
	const src_title = title_of(readFileSync(path.join(cache, rel), "utf8"));
	const dist_path = path.join(dist, rel);
	if (!existsSync(dist_path)) {
		console.log("MISSING  " + rel);
		bad++;
		continue;
	}
	const dist_title = title_of(readFileSync(dist_path, "utf8"));
	if (src_title !== dist_title) {
		console.log("TITLE    " + rel + "\n  old: " + src_title + "\n  new: " + dist_title);
		bad++;
	}
}
console.log("\ntitle/url issues: " + bad + "  (checked " + rels.length + " pages)");
