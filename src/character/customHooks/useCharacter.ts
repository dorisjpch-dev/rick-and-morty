import { useQuery } from "@tanstack/react-query";
import { getCharacter } from "../data/characterApi";
import { characterKeys } from "./characterKeys";

export function useCharacter(id: string | undefined) {
	return useQuery({
		queryKey: characterKeys.detail(id ?? ""),
		queryFn: () => getCharacter(id as string),
		enabled: Boolean(id),
	});
}
