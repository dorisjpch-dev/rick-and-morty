import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const services = [
	{
		label: "api",
		bin: "json-server",
		args: ["db.json", "--port", "3000"],
	},
	{ label: "web", bin: "vite", args: [] },
];

const children = [];
let stopping = false;

function binPath(name) {
	return join(root, "node_modules", ".bin", name);
}

function killTree(child, signal) {
	if (child.pid === undefined || child.exitCode !== null) return;
	try {
		process.kill(-child.pid, signal);
	} catch {
		child.kill(signal);
	}
}

function stop(code) {
	if (stopping) return;
	stopping = true;

	for (const child of children) killTree(child, "SIGTERM");

	setTimeout(() => {
		for (const child of children) killTree(child, "SIGKILL");
		process.exit(code);
	}, 2000);
}

function start({ label, bin, args }) {
	const command = binPath(bin);
	if (!existsSync(command)) {
		console.error(`No está ${command}. Corré npm install.`);
		stop(1);
		return;
	}

	const child = spawn(command, args, {
		cwd: root,
		stdio: "inherit",
		detached: true,
	});

	child.on("error", (error) => {
		console.error(`${label}: ${error.message}`);
		stop(1);
	});

	child.on("exit", (exitCode, signal) => {
		if (stopping) return;
		const code = exitCode ?? 1;
		const reason = signal ? `por ${signal}` : `con código ${code}`;
		console.error(`\n${label} terminó ${reason}. Cerrando el otro proceso.`);
		stop(code);
	});

	children.push(child);
}

process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));

console.log(
	"Levantando la API en http://localhost:3000 y la SPA en http://localhost:5173",
);

for (const service of services) start(service);
