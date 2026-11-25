import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { jsonResponse, stubFetch } from "../../test/fetch";
import { characterPage, rick } from "../../test/fixtures";
import { createTestQueryClient, queryWrapper } from "../../test/render";
import { useCharacter } from "./useCharacter";
import { useCharacters } from "./useCharacters";

describe("useCharacter", () => {
	it("no consulta si no hay id", async () => {
		const fetchMock = stubFetch(() => jsonResponse(rick));
		const queryClient = createTestQueryClient();
		const { result } = renderHook(() => useCharacter(undefined), {
			wrapper: queryWrapper(queryClient),
		});

		await waitFor(() => {
			expect(result.current.fetchStatus).toBe("idle");
		});
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("carga el personaje cuando hay id", async () => {
		stubFetch(() => jsonResponse(rick));
		const queryClient = createTestQueryClient();
		const { result } = renderHook(() => useCharacter("1"), {
			wrapper: queryWrapper(queryClient),
		});

		await waitFor(() => {
			expect(result.current.isSuccess).toBe(true);
		});
		expect(result.current.data).toEqual(rick);
	});
});

describe("useCharacters", () => {
	it("pide la página y el nombre", async () => {
		const fetchMock = stubFetch(() => jsonResponse(characterPage([rick])));
		const queryClient = createTestQueryClient();
		const { result } = renderHook(() => useCharacters(2, "Rick"), {
			wrapper: queryWrapper(queryClient),
		});

		await waitFor(() => {
			expect(result.current.isSuccess).toBe(true);
		});
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters?_page=2&_per_page=20&name:contains=Rick",
			expect.any(Object),
		);
		expect(result.current.data?.data[0]?.name).toBe("Rick Sanchez");
	});
});
