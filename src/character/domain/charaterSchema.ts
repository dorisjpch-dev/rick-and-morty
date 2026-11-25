import { z } from "zod";
export const characterFormSchema = z.object({
	name: z.string().min(1, "El nombre es obligatorio"),
	status: z.enum(["Alive", "Dead", "unknown"]),
	species: z.string().min(1, "La especie es obligatoria"),
	type: z.string(),
	gender: z.enum(["Female", "Male", "Genderless", "unknown"]),
	location: z.string().min(1, "La ubicación es obligatoria"),
	image: z.url("URL inválida"),
});

export type CharacterForm = z.infer<typeof characterFormSchema>;
