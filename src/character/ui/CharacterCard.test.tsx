import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import type { Character } from "../domain/character";
import { CharacterCard } from "./CharacterCard";

const rick: Character = {
	id: 1,
	name: "Rick Sanchez",
	status: "Alive",
	species: "Human",
	type: "",
	gender: "Male",
	origin: { name: "Earth", url: "" },
	location: { name: "Earth", url: "" },
	image: "https://example.com/rick.png",
	episode: [],
};

function renderCard(character: Character) {
	render(
		<MemoryRouter>
			<CharacterCard character={character} to="/characters/1" />
		</MemoryRouter>,
	);
}

describe("CharacterCard", () => {
	it("muestra el nombre, el status y el link al detalle", () => {
		renderCard(rick);

		expect(
			screen.getByRole("heading", { name: "Rick Sanchez" }),
		).toBeInTheDocument();
		expect(screen.getByText("Alive")).toBeInTheDocument();
		expect(screen.getByText(/Human/)).toBeInTheDocument();
		expect(screen.getByText("Última ubicación")).toBeInTheDocument();
		expect(screen.getByText("Earth")).toBeInTheDocument();
		expect(screen.getByRole("link")).toHaveAttribute("href", "/characters/1");
	});

	it("muestra el status Dead", () => {
		renderCard({ ...rick, status: "Dead" });

		expect(screen.getByText("Dead")).toBeInTheDocument();
	});

	it("oculta la especie y la ubicación cuando vienen en blanco", () => {
		renderCard({
			...rick,
			species: "  ",
			location: { name: "  ", url: "" },
		});

		expect(screen.getByText("Alive")).toBeInTheDocument();
		expect(screen.queryByText("Última ubicación")).not.toBeInTheDocument();
		expect(screen.queryByText(/·/)).not.toBeInTheDocument();
	});
});
