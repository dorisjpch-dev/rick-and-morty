export type CharacterLocation = {
	name: string;
	url: string;
};

export type CharacterStatus = "Alive" | "Dead" | "unknown";

export type Character = {
	id: number | string;
	name: string;
	status: CharacterStatus;
	species: string;
	type: string;
	gender: string;
	origin: CharacterLocation;
	location: CharacterLocation;
	image: string;
	episode: string[];
	url?: string;
	created?: string;
};

export function episodeNumbersFromUrls(episodeUrls: string[]): number[] {
	return episodeUrls
		.map((url) => {
			const segment = url.split("/").filter(Boolean).at(-1);
			const value = Number(segment);
			return Number.isFinite(value) ? value : null;
		})
		.filter((value): value is number => value !== null);
}

export type PaginatedCharacters = {
	data: Character[];
	first: number;
	prev: number | null;
	next: number | null;
	last: number;
	pages: number;
	items: number; //alimenta la paginación
};
