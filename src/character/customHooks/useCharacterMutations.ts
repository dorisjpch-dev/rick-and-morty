import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	createCharacter,
	deleteCharacter,
	updateCharacter,
} from "../data/characterApi";
import type { CharacterForm } from "../domain/charaterSchema";
import { characterKeys } from "./characterKeys";

export function useCreateCharacter() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: createCharacter,
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: characterKeys.all });
		},
	});
}

export function useUpdateCharacter(id: string) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (form: CharacterForm) => updateCharacter(id, form),
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: characterKeys.all });
		},
	});
}

export function useDeleteCharacter() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: deleteCharacter,
		onSuccess: () => {
			void queryClient.invalidateQueries({ queryKey: characterKeys.all });
		},
	});
}
