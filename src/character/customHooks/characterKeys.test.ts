import { describe, expect, it } from "vitest";
import { characterKeys } from "./characterKeys";

describe("characterKeys", () => {
	it("arma las claves de listado y detalle", () => {
		expect(characterKeys.all).toEqual(["characters"]);
		expect(characterKeys.list(2, "Rick")).toEqual([
			"characters",
			"list",
			2,
			"Rick",
		]);
		expect(characterKeys.list(1)).toEqual(["characters", "list", 1, ""]);
		expect(characterKeys.detail("4")).toEqual(["characters", "detail", "4"]);
	});
});
