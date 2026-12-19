import { readFileSync } from "node:fs";
import path from "node:path";
function slug(title) {
	return title
		.toLowerCase()
		.replace(/['".,:;!?()[\]{}]/g, "")
		.replace(/\s+/g, "_")
		.replace(/[^a-z0-9_/-]/g, "")
		.replace(/^_+|_+$/g, "");
}
for (const name of ["xmlmarker", "numericbase", "pages"]) {
	const text = readFileSync(path.join("content", name + ".md"), "utf8");
	const pages = text.split(/\n(?=## )/).filter((c) => c.startsWith("## "));
	console.log("=== " + name + " (" + pages.length + ") ===");
	for (const page of pages) {
		const heading = page.split("\n")[0].slice(3).trim();
		const m = /url: (\S+)/.exec(page);
		const url = m ? m[1] : "?";
		const base = url.substring(url.lastIndexOf("/") + 1);
		const derived = slug(heading) + ".htm";
		if (base !== derived) {
			console.log("  MISMATCH  title=" + JSON.stringify(heading) + "  url=" + base + "  derived=" + derived);
		}
	}
}
