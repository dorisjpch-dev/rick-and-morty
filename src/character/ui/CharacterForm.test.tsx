import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterForm, emptyDefaults } from "./CharacterForm";

describe("CharacterForm", () => {
	it("muestra los campos y la vista previa", () => {
		render(
			<CharacterForm
				defaultValues={emptyDefaults}
				submitLabel="Crear"
				isSubmitting={false}
				onSubmit={vi.fn()}
			/>,
		);

		expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
		expect(screen.getByLabelText("Estado")).toBeInTheDocument();
		expect(screen.getByLabelText("Género")).toBeInTheDocument();
		expect(screen.getByLabelText("Especie")).toBeInTheDocument();
		expect(screen.getByLabelText("Tipo (opcional)")).toBeInTheDocument();
		expect(screen.getByLabelText("Última ubicación")).toBeInTheDocument();
		expect(screen.getByLabelText("URL de la imagen")).toHaveValue(
			emptyDefaults.image,
		);
		expect(screen.getByText("Vista previa")).toBeInTheDocument();
	});

	it("explica qué falta cuando se envía vacío", async () => {
		const onSubmit = vi.fn();
		render(
			<CharacterForm
				defaultValues={emptyDefaults}
				submitLabel="Crear"
				isSubmitting={false}
				onSubmit={onSubmit}
			/>,
		);

		fireEvent.change(screen.getByLabelText("URL de la imagen"), {
			target: { value: "no-es-url" },
		});
		fireEvent.click(screen.getByRole("button", { name: "Crear" }));

		expect(
			await screen.findByText("El nombre es obligatorio"),
		).toBeInTheDocument();
		expect(screen.getByText("La especie es obligatoria")).toBeInTheDocument();
		expect(screen.getByText("La ubicación es obligatoria")).toBeInTheDocument();
		expect(screen.getByText("URL inválida")).toBeInTheDocument();
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("entrega los valores cuando el formulario es válido", async () => {
		const onSubmit = vi.fn();
		render(
			<CharacterForm
				defaultValues={emptyDefaults}
				submitLabel="Crear"
				isSubmitting={false}
				onSubmit={onSubmit}
			/>,
		);

		fireEvent.change(screen.getByLabelText("Nombre"), {
			target: { value: "Birdperson" },
		});
		fireEvent.change(screen.getByLabelText("Especie"), {
			target: { value: "Alien" },
		});
		fireEvent.change(screen.getByLabelText("Última ubicación"), {
			target: { value: "Bird World" },
		});
		fireEvent.click(screen.getByRole("button", { name: "Crear" }));

		await waitFor(() => {
			expect(onSubmit).toHaveBeenCalledTimes(1);
		});
		expect(onSubmit.mock.calls[0]?.[0]).toEqual({
			name: "Birdperson",
			status: "Alive",
			species: "Alien",
			type: "",
			gender: "unknown",
			location: "Bird World",
			image: emptyDefaults.image,
		});
	});

	it("deshabilita el envío mientras se guarda", () => {
		render(
			<CharacterForm
				defaultValues={emptyDefaults}
				submitLabel="Guardar"
				isSubmitting
				onSubmit={vi.fn()}
			/>,
		);

		expect(screen.getByRole("button", { name: "Guardar" })).toBeDisabled();
	});
});
