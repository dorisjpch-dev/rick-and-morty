import { fetchApi } from "../../shared/api/http";
import type { Character, PaginatedCharacters } from "../domain/character";
import type { CharacterForm } from "../domain/charaterSchema";

const PER_PAGE = 20;

export function formToCharacter(form: CharacterForm): Omit<Character, "id"> {
	const location = { name: form.location, url: "" };
	return {
		name: form.name,
		status: form.status,
		species: form.species,
		type: form.type,
		gender: form.gender,
		origin: location,
		location,
		image: form.image,
		episode: [],
	};
}

export function getCharacters(page: number, name = "") {
	const query = name.trim();
	const search = query ? `&name:contains=${encodeURIComponent(query)}` : "";
	return fetchApi<PaginatedCharacters>(
		`/characters?_page=${page}&_per_page=${PER_PAGE}${search}`,
	);
}

export async function getCharacter(id: string) {
	return fetchApi<Character>(`/characters/${id}`);
}

export function createCharacter(form: CharacterForm) {
	return fetchApi<Character>("/characters", {
		method: "POST",
		body: JSON.stringify(formToCharacter(form)),
	});
}

export function updateCharacter(id: string, form: CharacterForm) {
	return fetchApi<Character>(`/characters/${id}`, {
		method: "PUT",
		body: JSON.stringify(formToCharacter(form)),
	});
}

export function deleteCharacter(id: string) {
	return fetchApi<void>(`/characters/${id}`, {
		method: "DELETE",
	});
}
