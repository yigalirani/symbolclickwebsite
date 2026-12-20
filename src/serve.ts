import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { spawn, type ChildProcess } from "node:child_process";
import path from "node:path";
const root = path.join(process.cwd(), "dist");
const port = Number(process.env.PORT || 80);
const types: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".htm": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".png": "image/png",
	".gif": "image/gif",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".exe": "application/octet-stream",
	".zip": "application/zip",
	".doc": "application/msword"
};
const nbase_children = new Map<string, ChildProcess>();
function open_solution(file: string): void {
	const existing = nbase_children.get(file);
	if (existing && existing.exitCode === null) {
		return;
	}
	const exe = path.join(process.cwd(), "nbase.exe");
	const child = spawn(exe, [file], { detached: true, stdio: "ignore" });
	child.on("error", function ignore_error() { nbase_children.delete(file); });
	child.on("exit", function clear_child() { nbase_children.delete(file); });
	child.unref();
	nbase_children.set(file, child);
}
function resolve_file(url_path: string): string | undefined {
	let rel = decodeURIComponent(url_path.split("?")[0] ?? "");
	if (rel === "/" || rel === "") {
		rel = "/index.htm";
	}
	const target = path.join(root, rel);
	if (!target.startsWith(root)) {
		return undefined;
	}
	try {
		const stat = statSync(target);
		if (stat.isDirectory()) {
			return path.join(target, "index.htm");
		}
		return target;
	} catch {
		return undefined;
	}
}
const server = createServer(function handle(req, res) {
	const file = resolve_file(req.url || "/");
	if (!file) {
		res.writeHead(404, { "Content-Type": "text/plain" });
		res.end("Not found");
		return;
	}
	try {
		const data = readFileSync(file);
		const ext = path.extname(file).toLowerCase();
		const type = types[ext] || "application/octet-stream";
		const headers: Record<string, string> = { "Content-Type": type };
		if (ext === ".num") {
			headers["Content-Disposition"] = `attachment; filename="${path.basename(file)}"`;
		}
		res.writeHead(200, headers);
		res.end(data);
		if (ext === ".num" && req.method === "GET") {
			open_solution(file);
		}
	} catch {
		res.writeHead(404, { "Content-Type": "text/plain" });
		res.end("Not found");
	}
});
server.listen(port, function started() {
	console.log(`serving dist on http://localhost:${port}`);
});
