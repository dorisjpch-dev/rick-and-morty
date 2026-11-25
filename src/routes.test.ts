import { describe, expect, it } from "vitest";
import { characterDetailPath, characterEditPath, routes } from "./routes";

describe("routes", () => {
	it("arma el detalle y la edición a partir del id", () => {
		expect(routes.home).toBe("/");
		expect(routes.charactersNew).toBe("/characters/new");
		expect(routes.characterDetails).toBe("/characters/:id");
		expect(routes.characterEdit).toBe("/characters/:id/edit");
		expect(characterDetailPath(1)).toBe("/characters/1");
		expect(characterDetailPath("2")).toBe("/characters/2");
		expect(characterEditPath("2")).toBe("/characters/2/edit");
	});
});
