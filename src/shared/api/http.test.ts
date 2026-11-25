import { describe, expect, it } from "vitest";
import { jsonResponse, stubFetch } from "../../test/fetch";
import { fetchApi } from "./http";

describe("fetchApi", () => {
	it("devuelve el JSON cuando la respuesta es correcta", async () => {
		const fetchMock = stubFetch(() => jsonResponse({ name: "Rick" }));

		await expect(fetchApi("/characters")).resolves.toEqual({ name: "Rick" });
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters",
			expect.objectContaining({
				headers: { "Content-Type": "application/json" },
			}),
		);
	});

	it("conserva el método y suma los headers propios", async () => {
		const fetchMock = stubFetch(() => jsonResponse({ ok: true }));

		await fetchApi("/characters", {
			method: "POST",
			body: "{}",
			headers: { "X-Test": "1" },
		});

		expect(fetchMock).toHaveBeenCalledWith("/api/characters", {
			method: "POST",
			body: "{}",
			headers: {
				"Content-Type": "application/json",
				"X-Test": "1",
			},
		});
	});

	it("no lee el cuerpo de una respuesta 204", async () => {
		stubFetch(() => new Response(null, { status: 204 }));

		await expect(
			fetchApi("/characters/1", { method: "DELETE" }),
		).resolves.toBeUndefined();
	});

	it("informa el status cuando la respuesta falla", async () => {
		stubFetch(() => new Response("no", { status: 404 }));

		await expect(fetchApi("/characters/9")).rejects.toThrow(
			"HTTP error! status: 404",
		);
	});
});
