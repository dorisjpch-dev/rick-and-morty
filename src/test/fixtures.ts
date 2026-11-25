import type {
	Character,
	PaginatedCharacters,
} from "../character/domain/character";
import type { CharacterForm } from "../character/domain/charaterSchema";

export const rick: Character = {
	id: "1",
	name: "Rick Sanchez",
	status: "Alive",
	species: "Human",
	type: "",
	gender: "Male",
	origin: { name: "Earth (C-137)", url: "" },
	location: { name: "Citadel of Ricks", url: "" },
	image: "https://example.com/rick.png",
	episode: [
		"https://rickandmortyapi.com/api/episode/1",
		"https://rickandmortyapi.com/api/episode/22",
	],
};

export const birdpersonForm: CharacterForm = {
	name: "Birdperson",
	status: "Dead",
	species: "Alien",
	type: "Bird",
	gender: "Male",
	location: "Bird World",
	image: "https://example.com/bird.png",
};

export function characterPage(
	characters: Character[],
	pages = 1,
	next: number | null = null,
): PaginatedCharacters {
	return {
		data: characters,
		first: 1,
		prev: null,
		next,
		last: pages,
		pages,
		items: characters.length,
	};
}
