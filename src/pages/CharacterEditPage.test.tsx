import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { installCharacterFetch, jsonResponse, stubFetch } from "../test/fetch";
import { rick } from "../test/fixtures";
import { renderRoutes } from "../test/render";
import { CharacterEditPage } from "./CharacterEditPage";

function renderEdit() {
	return renderRoutes(
		[
			{ path: "/characters/:id/edit", element: <CharacterEditPage /> },
			{ path: "/characters/:id", element: <p>detalle</p> },
		],
		"/characters/1/edit",
	);
}

describe("CharacterEditPage", () => {
	it("precarga el personaje", async () => {
		installCharacterFetch();
		renderEdit();

		expect(
			await screen.findByRole("heading", { name: "Editar Rick Sanchez" }),
		).toBeInTheDocument();
		expect(screen.getByLabelText("Nombre")).toHaveValue("Rick Sanchez");
		expect(screen.getByLabelText("Especie")).toHaveValue("Human");
		expect(screen.getByLabelText("Última ubicación")).toHaveValue(
			"Citadel of Ricks",
		);
		expect(screen.getByRole("link", { name: "Volver" })).toHaveAttribute(
			"href",
			"/characters/1",
		);
	});

	it("traduce un género desconocido a unknown", async () => {
		installCharacterFetch({ character: { ...rick, gender: "Robot" } });
		renderEdit();

		expect(
			await screen.findByRole("combobox", { name: "Género" }),
		).toHaveTextContent("unknown");
	});

	it("guarda y vuelve a la ficha", async () => {
		const fetchMock = installCharacterFetch();
		renderEdit();

		const name = await screen.findByLabelText("Nombre");
		fireEvent.change(name, { target: { value: "Rick Prime" } });
		fireEvent.click(screen.getByRole("button", { name: "Guardar" }));

		expect(await screen.findByText("detalle")).toBeInTheDocument();
		const put = fetchMock.mock.calls.find(([, init]) => init?.method === "PUT");
		expect(put?.[0]).toBe("/api/characters/1");
		expect(JSON.parse(String(put?.[1]?.body))).toMatchObject({
			name: "Rick Prime",
			gender: "Male",
			episode: [],
		});
	});

	it("muestra el error de carga", async () => {
		stubFetch(() => jsonResponse({}, 500));
		renderEdit();

		expect(await screen.findByRole("alert")).toHaveTextContent(
			"HTTP error! status: 500",
		);
		await waitFor(() => {
			expect(screen.getByRole("link", { name: "Volver" })).toHaveAttribute(
				"href",
				"/",
			);
		});
	});
});
