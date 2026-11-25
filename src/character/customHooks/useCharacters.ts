import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCharacters } from "../data/characterApi";
import { characterKeys } from "./characterKeys";

export function useCharacters(page: number, name = "") {
	return useQuery({
		queryKey: characterKeys.list(page, name),
		queryFn: () => getCharacters(page, name),
		placeholderData: keepPreviousData,
		staleTime: 30_000,
	});
}
