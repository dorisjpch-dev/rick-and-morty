import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
	deferred,
	emptyResponse,
	installCharacterFetch,
	jsonResponse,
	stubFetch,
} from "../test/fetch";
import { rick } from "../test/fixtures";
import { renderRoutes } from "../test/render";
import { CharacterDetailPage } from "./CharacterDetailPage";

function renderDetail() {
	return renderRoutes(
		[
			{ path: "/characters/:id", element: <CharacterDetailPage /> },
			{ path: "/", element: <p>listado</p> },
		],
		"/characters/1",
	);
}

describe("CharacterDetailPage", () => {
	it("muestra la ficha y los episodios", async () => {
		installCharacterFetch();
		renderDetail();

		expect(
			await screen.findByRole("heading", { level: 1, name: "Rick Sanchez" }),
		).toBeInTheDocument();
		expect(screen.getByText("Alive")).toBeInTheDocument();
		expect(screen.getByText(/Human/)).toBeInTheDocument();
		expect(screen.getByText("Male")).toBeInTheDocument();
		expect(screen.getByText("Earth (C-137)")).toBeInTheDocument();
		expect(screen.getByText("Citadel of Ricks")).toBeInTheDocument();
		expect(screen.queryByText("Tipo")).not.toBeInTheDocument();
		expect(screen.getByText("1")).toBeInTheDocument();
		expect(screen.getByText("22")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Editar" })).toHaveAttribute(
			"href",
			"/characters/1/edit",
		);
		expect(screen.getByRole("link", { name: "Volver" })).toHaveAttribute(
			"href",
			"/",
		);
	});

	it("avisa cuando no hay episodios y muestra el tipo", async () => {
		installCharacterFetch({
			character: { ...rick, episode: [], type: "Cronenberg" },
		});
		renderDetail();

		expect(
			await screen.findByText("Este personaje no tiene episodios."),
		).toBeInTheDocument();
		expect(screen.getByText("Tipo")).toBeInTheDocument();
		expect(screen.getByText("Cronenberg")).toBeInTheDocument();
	});

	it("explica que el personaje no existe", async () => {
		stubFetch(() => jsonResponse({}, 404));
		renderDetail();

		expect(
			await screen.findByText("Ese personaje no existe."),
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: "Volver al listado" }),
		).toHaveAttribute("href", "/");
	});

	it("muestra otros errores de carga", async () => {
		stubFetch(() => jsonResponse({}, 500));
		renderDetail();

		expect(await screen.findByRole("alert")).toHaveTextContent(
			"HTTP error! status: 500",
		);
	});

	it("cierra el diálogo de borrado sin llamar al servidor", async () => {
		const fetchMock = installCharacterFetch();
		renderDetail();

		fireEvent.click(await screen.findByRole("button", { name: "Borrar" }));
		const dialog = await screen.findByRole("dialog");
		expect(
			within(dialog).getByRole("heading", { name: "¿Borrar a Rick Sanchez?" }),
		).toBeInTheDocument();
		expect(
			within(dialog).getByText(/va a desaparecer del listado/),
		).toBeInTheDocument();

		fireEvent.click(within(dialog).getByRole("button", { name: "Cancelar" }));

		await waitFor(() => {
			expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
		});
		expect(
			fetchMock.mock.calls.some(([, init]) => init?.method === "DELETE"),
		).toBe(false);
		expect(
			screen.getByRole("heading", { level: 1, name: "Rick Sanchez" }),
		).toBeInTheDocument();
	});

	it("borra el personaje y vuelve al listado", async () => {
		const pending = deferred<Response>();
		const fetchMock = stubFetch((_url, init) => {
			if (init?.method === "DELETE") return pending.promise;
			return jsonResponse(rick);
		});
		renderDetail();

		fireEvent.click(await screen.findByRole("button", { name: "Borrar" }));
		const dialog = await screen.findByRole("dialog");
		fireEvent.click(within(dialog).getByRole("button", { name: "Borrar" }));

		expect(
			await screen.findByRole("button", { name: "Borrando…" }),
		).toBeDisabled();
		expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();

		pending.resolve(emptyResponse());

		expect(await screen.findByText("listado")).toBeInTheDocument();
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/characters/1",
			expect.objectContaining({ method: "DELETE" }),
		);
	});
});
