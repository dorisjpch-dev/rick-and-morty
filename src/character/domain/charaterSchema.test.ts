import { describe, expect, it } from "vitest";
import { birdpersonForm } from "../../test/fixtures";
import { characterFormSchema } from "./charaterSchema";

describe("characterFormSchema", () => {
	it("acepta un personaje completo", () => {
		expect(characterFormSchema.safeParse(birdpersonForm).success).toBe(true);
	});

	it("acepta el tipo vacío", () => {
		expect(
			characterFormSchema.safeParse({ ...birdpersonForm, type: "" }).success,
		).toBe(true);
	});

	it("exige nombre, especie y ubicación", () => {
		const result = characterFormSchema.safeParse({
			...birdpersonForm,
			name: "",
			species: "",
			location: "",
		});

		expect(result.success).toBe(false);
		if (result.success) return;

		const messages = result.error.issues.map((issue) => issue.message);
		expect(messages).toContain("El nombre es obligatorio");
		expect(messages).toContain("La especie es obligatoria");
		expect(messages).toContain("La ubicación es obligatoria");
	});

	it("rechaza una imagen que no es una URL", () => {
		const result = characterFormSchema.safeParse({
			...birdpersonForm,
			image: "no-es-url",
		});

		expect(result.success).toBe(false);
		if (result.success) return;
		expect(result.error.issues[0]?.message).toBe("URL inválida");
	});

	it("rechaza un estado fuera de la lista", () => {
		const result = characterFormSchema.safeParse({
			...birdpersonForm,
			status: "Sleeping",
		});

		expect(result.success).toBe(false);
	});
});
