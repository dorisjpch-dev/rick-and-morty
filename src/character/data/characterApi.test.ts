import { describe, expect, it } from "vitest";
import { jsonResponse, stubFetch } from "../../test/fetch";
import { birdpersonForm, characterPage, rick } from "../../test/fixtures";
import {
	createCharacter,
	deleteCharacter,
	formToCharacter,
	getCharacter,
	getCharacters,
	updateCharacter,
} from "./characterApi";

describe("formToCharacter", () => {
	it("arma origen y ubicación y no manda id ni episodios", () => {
		expect(formToCharacter(birdpersonForm)).toEqual({
			name: "Birdperson",
			status: "Dead",
			species: "Alien",
			type: "Bird",
			gender: "Male",
			origin: { name: "Bird World", url: "" },
			location: { name: "Bird World", url: "" },
			image: "https://example.com/bird.png",
			episode: [],
		});
	});
});

describe("characterApi", () => {
	it("pide la página y el nombre codificado", async () => {
		const fetchMock = stubFetch(() => jsonResponse(characterPage([rick])));

		await expect(getCharacters(2, "Summer Smith")).resolves.toEqual(
			characterPage([rick]),
		);
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters?_page=2&_per_page=20&name:contains=Summer%20Smith",
			expect.objectContaining({
				headers: expect.objectContaining({
					"Content-Type": "application/json",
				}),
			}),
		);
	});

	it("omite el filtro si el nombre está vacío", async () => {
		const fetchMock = stubFetch(() => jsonResponse(characterPage([])));

		await getCharacters(1, "   ");

		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters?_page=1&_per_page=20",
			expect.any(Object),
		);
	});

	it("pide un personaje por id", async () => {
		const fetchMock = stubFetch(() => jsonResponse(rick));

		await expect(getCharacter("1")).resolves.toEqual(rick);
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/1",
			expect.any(Object),
		);
	});

	it("crea el personaje sin id", async () => {
		const created = { ...rick, id: "99", name: "Birdperson" };
		const fetchMock = stubFetch(() => jsonResponse(created));

		await expect(createCharacter(birdpersonForm)).resolves.toEqual(created);

		const [, init] = fetchMock.mock.calls[0] ?? [];
		expect(init?.method).toBe("POST");
		expect(JSON.parse(String(init?.body))).toEqual(
			formToCharacter(birdpersonForm),
		);
		expect(JSON.parse(String(init?.body))).not.toHaveProperty("id");
	});

	it("actualiza el personaje indicado", async () => {
		const fetchMock = stubFetch(() => jsonResponse(rick));

		await updateCharacter("7", birdpersonForm);

		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/7",
			expect.objectContaining({
				method: "PUT",
				body: JSON.stringify(formToCharacter(birdpersonForm)),
			}),
		);
	});

	it("borra el personaje indicado", async () => {
		const fetchMock = stubFetch(() => new Response(null, { status: 204 }));

		await expect(deleteCharacter("7")).resolves.toBeUndefined();
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/7",
			expect.objectContaining({ method: "DELETE" }),
		);
	});
});
