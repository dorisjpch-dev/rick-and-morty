import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";
import { installCharacterFetch } from "./test/fetch";
import { createTestQueryClient } from "./test/render";

function renderApp(path: string) {
	const queryClient = createTestQueryClient();
	return render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={[path]}>
				<App />
			</MemoryRouter>
		</QueryClientProvider>,
	);
}

describe("App", () => {
	it("muestra el listado con el título de la serie", async () => {
		installCharacterFetch();
		renderApp("/");

		expect(
			within(screen.getByRole("banner")).getByRole("heading", {
				level: 1,
				name: /Rick and Morty/,
			}),
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Personajes" }),
		).toBeInTheDocument();
		expect(
			await screen.findByRole("heading", { name: "Rick Sanchez" }),
		).toBeInTheDocument();
	});

	it("abre la ficha y el título vuelve al listado", async () => {
		installCharacterFetch();
		renderApp("/");

		fireEvent.click(await screen.findByRole("link", { name: /Rick Sanchez/ }));

		expect(
			await screen.findByRole("heading", { level: 1, name: "Rick Sanchez" }),
		).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "Episodios" }),
		).toBeInTheDocument();
		expect(
			within(screen.getByRole("banner")).queryByRole("heading"),
		).not.toBeInTheDocument();

		fireEvent.click(within(screen.getByRole("banner")).getByRole("link"));

		expect(
			await screen.findByRole("heading", { name: "Personajes" }),
		).toBeInTheDocument();
	});

	it("abre el alta", () => {
		installCharacterFetch();
		renderApp("/characters/new");

		expect(
			screen.getByRole("heading", { level: 1, name: "Crear personaje" }),
		).toBeInTheDocument();
		expect(screen.getByRole("banner")).toBeInTheDocument();
	});

	it("abre la edición", async () => {
		installCharacterFetch();
		renderApp("/characters/1/edit");

		expect(
			await screen.findByRole("heading", { name: "Editar Rick Sanchez" }),
		).toBeInTheDocument();
		expect(screen.getByLabelText("Nombre")).toHaveValue("Rick Sanchez");
	});
});
