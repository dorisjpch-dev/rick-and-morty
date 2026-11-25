import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TOTAL = 826;
const dbPath = join(dirname(fileURLToPath(import.meta.url)), "..", "db.json");
const ids = Array.from({ length: TOTAL }, (_, i) => i + 1).join(",");
const url = `https://rickandmortyapi.com/api/character/${ids}`;

const response = await fetch(url);
if (!response.ok) {
	throw new Error(`API ${response.status}. Esperá 5 min y reintentá.`);
}

const characters = await response.json();

await writeFile(
	dbPath,
	`${JSON.stringify(
		{
			$schema: "./node_modules/json-server/schema.json",
			characters,
		},
		null,
		2,
	)}\n`,
);

console.log(`Seeded ${characters.length} characters to ${dbPath}`);
