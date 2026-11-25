import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppHeader } from "./AppHeader";

function renderHeader(path: string) {
	render(
		<MemoryRouter initialEntries={[path]}>
			<AppHeader />
		</MemoryRouter>,
	);
}

describe("AppHeader", () => {
	it("es el título de la página en el inicio y vuelve al listado", () => {
		renderHeader("/");

		const header = screen.getByRole("banner");
		expect(
			within(header).getByRole("heading", { level: 1, name: /Rick and Morty/ }),
		).toBeInTheDocument();
		expect(within(header).getByRole("link")).toHaveAttribute("href", "/");
	});

	it("en el resto de las rutas el título no compite con el h1 de la página", () => {
		renderHeader("/characters/1");

		const header = screen.getByRole("banner");
		expect(within(header).queryByRole("heading")).not.toBeInTheDocument();
		expect(
			within(header).getByRole("link", { name: /Rick and Morty/ }),
		).toHaveAttribute("href", "/");
	});
});
