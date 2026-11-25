import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { installCharacterFetch, jsonResponse, stubFetch } from "../test/fetch";
import { rick } from "../test/fixtures";
import { renderRoutes } from "../test/render";
import { CharacterCreatePage } from "./CharacterCreatePage";

function renderCreate() {
	return renderRoutes(
		[
			{ path: "/characters/new", element: <CharacterCreatePage /> },
			{ path: "/characters/:id", element: <p>detalle</p> },
		],
		"/characters/new",
	);
}

function fillRequired() {
	fireEvent.change(screen.getByLabelText("Nombre"), {
		target: { value: "Birdperson" },
	});
	fireEvent.change(screen.getByLabelText("Especie"), {
		target: { value: "Alien" },
	});
	fireEvent.change(screen.getByLabelText("Última ubicación"), {
		target: { value: "Bird World" },
	});
}

describe("CharacterCreatePage", () => {
	it("muestra el formulario para volver al listado", () => {
		renderCreate();

		expect(
			screen.getByRole("heading", { name: "Crear personaje" }),
		).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Volver" })).toHaveAttribute(
			"href",
			"/",
		);
	});

	it("crea el personaje y abre su ficha", async () => {
		const fetchMock = installCharacterFetch({
			created: { ...rick, id: "99", name: "Birdperson" },
		});
		renderCreate();
		fillRequired();
		fireEvent.click(screen.getByRole("button", { name: "Crear" }));

		expect(await screen.findByText("detalle")).toBeInTheDocument();
		const post = fetchMock.mock.calls.find(
			([, init]) => init?.method === "POST",
		);
		expect(post?.[0]).toBe("/api/characters");
		expect(JSON.parse(String(post?.[1]?.body))).toMatchObject({
			name: "Birdperson",
			species: "Alien",
			location: { name: "Bird World", url: "" },
			episode: [],
		});
		expect(JSON.parse(String(post?.[1]?.body))).not.toHaveProperty("id");
	});

	it("se queda en el formulario si el alta falla", async () => {
		const fetchMock = stubFetch((_url, init) => {
			if (init?.method === "POST") return jsonResponse({}, 500);
			return jsonResponse({});
		});
		renderCreate();
		fillRequired();
		fireEvent.click(screen.getByRole("button", { name: "Crear" }));

		await waitFor(() => {
			expect(
				fetchMock.mock.calls.some(([, init]) => init?.method === "POST"),
			).toBe(true);
			expect(screen.getByRole("button", { name: "Crear" })).toBeEnabled();
		});
		expect(
			screen.getByRole("heading", { name: "Crear personaje" }),
		).toBeInTheDocument();
		expect(screen.queryByText("detalle")).not.toBeInTheDocument();
	});
});
