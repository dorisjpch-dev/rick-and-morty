import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { deferred, jsonResponse, stubFetch } from "../test/fetch";
import { characterPage, rick } from "../test/fixtures";
import { renderWithProviders } from "../test/render";
import { CharacterListPage } from "./CharacterListPage";

describe("CharacterListPage", () => {
	it("muestra los personajes cuando termina de cargar", async () => {
		const pending = deferred<Response>();
		stubFetch(() => pending.promise);
		renderWithProviders(<CharacterListPage />);

		await waitFor(() => {
			expect(
				screen.queryByRole("heading", { name: "Rick Sanchez" }),
			).toBeNull();
		});

		pending.resolve(jsonResponse(characterPage([rick])));

		expect(
			await screen.findByRole("heading", { name: "Rick Sanchez" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Crear" })).toHaveAttribute(
			"href",
			"/characters/new",
		);
	});

	it("avisa cuando no hay personajes", async () => {
		stubFetch(() => jsonResponse(characterPage([])));
		renderWithProviders(<CharacterListPage />);

		expect(await screen.findByText("No hay personajes.")).toBeInTheDocument();
	});

	it("muestra el error de la consulta", async () => {
		stubFetch(() => jsonResponse({}, 500));
		renderWithProviders(<CharacterListPage />);

		expect(await screen.findByRole("alert")).toHaveTextContent(
			"HTTP error! status: 500",
		);
	});

	it("busca por nombre después de escribir", async () => {
		stubFetch((url) => {
			if (url.includes("name:contains="))
				return jsonResponse(characterPage([]));
			return jsonResponse(characterPage([rick]));
		});
		renderWithProviders(<CharacterListPage />);

		expect(
			await screen.findByRole("heading", { name: "Rick Sanchez" }),
		).toBeInTheDocument();
		fireEvent.change(screen.getByLabelText("Buscar por nombre"), {
			target: { value: "Summer" },
		});

		expect(
			await screen.findByText(
				"No hay personajes que coincidan con “Summer”.",
				undefined,
				{ timeout: 2000 },
			),
		).toBeInTheDocument();
	});

	it("pide la página elegida", async () => {
		const fetchMock = stubFetch(() => jsonResponse(characterPage([rick], 3)));
		renderWithProviders(<CharacterListPage />);

		expect(
			await screen.findByRole("heading", { name: "Rick Sanchez" }),
		).toBeInTheDocument();
		fireEvent.click(screen.getByRole("button", { name: "Go to page 2" }));

		await waitFor(() => {
			expect(
				fetchMock.mock.calls.some(([url]) => String(url).includes("_page=2")),
			).toBe(true);
		});
	});
});
