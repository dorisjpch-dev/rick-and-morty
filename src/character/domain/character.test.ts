import { describe, expect, it } from "vitest";
import { episodeNumbersFromUrls } from "./character";

describe("episodeNumbersFromUrls", () => {
	it("saca el número del último segmento de cada URL", () => {
		expect(
			episodeNumbersFromUrls([
				"https://rickandmortyapi.com/api/episode/1",
				"https://rickandmortyapi.com/api/episode/22",
			]),
		).toEqual([1, 22]);
	});

	it("ignora segmentos que no son números", () => {
		expect(
			episodeNumbersFromUrls([
				"https://rickandmortyapi.com/api/episode/1",
				"https://rickandmortyapi.com/api/episode/abc",
			]),
		).toEqual([1]);
	});

	it("devuelve una lista vacía si no hay episodios", () => {
		expect(episodeNumbersFromUrls([])).toEqual([]);
	});

	it("toma el número aunque la URL termine en barra", () => {
		expect(
			episodeNumbersFromUrls(["https://rickandmortyapi.com/api/episode/7/"]),
		).toEqual([7]);
	});
});
