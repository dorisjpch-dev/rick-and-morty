import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { emptyResponse, jsonResponse, stubFetch } from "../../test/fetch";
import { birdpersonForm, rick } from "../../test/fixtures";
import { createTestQueryClient, queryWrapper } from "../../test/render";
import { characterKeys } from "./characterKeys";
import {
	useCreateCharacter,
	useDeleteCharacter,
	useUpdateCharacter,
} from "./useCharacterMutations";

describe("mutaciones de personajes", () => {
	it("crea, actualiza y borra invalidando el listado", async () => {
		const fetchMock = stubFetch((_url, init) => {
			if (init?.method === "DELETE") return emptyResponse();
			return jsonResponse({ ...rick, id: "99" });
		});
		const queryClient = createTestQueryClient();
		const invalidate = vi.spyOn(queryClient, "invalidateQueries");
		const wrapper = queryWrapper(queryClient);

		const create = renderHook(() => useCreateCharacter(), { wrapper });
		await act(async () => {
			await create.result.current.mutateAsync(birdpersonForm);
		});
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters",
			expect.objectContaining({ method: "POST" }),
		);

		const update = renderHook(() => useUpdateCharacter("4"), { wrapper });
		await act(async () => {
			await update.result.current.mutateAsync(birdpersonForm);
		});
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/4",
			expect.objectContaining({ method: "PUT" }),
		);

		const remove = renderHook(() => useDeleteCharacter(), { wrapper });
		await act(async () => {
			await remove.result.current.mutateAsync("4");
		});
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/4",
			expect.objectContaining({ method: "DELETE" }),
		);

		await waitFor(() => {
			expect(invalidate).toHaveBeenCalledTimes(3);
		});
		expect(invalidate).toHaveBeenCalledWith({ queryKey: characterKeys.all });
	});
});
