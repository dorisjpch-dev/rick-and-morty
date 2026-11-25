import {
	Alert,
	Box,
	Button,
	Container,
	Grid,
	Pagination,
	Skeleton,
	Stack,
	TextField,
	Typography,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { characterKeys } from "../character/customHooks/characterKeys";
import { useCharacters } from "../character/customHooks/useCharacters";
import { getCharacters } from "../character/data/characterApi";
import type { Character } from "../character/domain/character";
import { primaryButtonSx } from "../character/ui/buttonSx";
import { CharacterCard } from "../character/ui/CharacterCard";
import { characterDetailPath, routes } from "../routes";
import { useDebounce } from "../shared/hooks/useDebounce";

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;

export function CharacterListPage() {
	const queryClient = useQueryClient();
	const [searchParams, setSearchParams] = useSearchParams();
	const page = Number(searchParams.get("page")) || 1;
	const name = searchParams.get("q") ?? "";
	const [searchInput, setSearchInput] = useState(name);
	const debouncedName = useDebounce(searchInput.trim(), 300);
	const { data, isPending, isError, error, isPlaceholderData } = useCharacters(
		page,
		name,
	);

	useEffect(() => {
		setSearchInput(name);
	}, [name]);

	useEffect(() => {
		if (debouncedName !== searchInput.trim()) {
			return;
		}
		if (debouncedName === name) {
			return;
		}
		setSearchParams((current) => {
			const params = new URLSearchParams(current);
			if (debouncedName) {
				params.set("q", debouncedName);
			} else {
				params.delete("q");
			}
			params.delete("page");
			return params;
		});
	}, [debouncedName, name, searchInput, setSearchParams]);

	useEffect(() => {
		const nextPage = data?.next;
		if (nextPage == null) {
			return;
		}
		void queryClient
			.query({
				queryKey: characterKeys.list(nextPage, name),
				queryFn: () => getCharacters(nextPage, name),
				staleTime: 30_000,
			})
			.catch(() => {});
	}, [data?.next, name, queryClient]);

	function previewCharacter(character: Character) {
		queryClient.setQueryData(
			characterKeys.detail(String(character.id)),
			character,
		);
	}

	const characters = data?.data ?? [];
	const pages = data?.pages ?? 1;

	return (
		<Container sx={{ py: 4 }}>
			<Stack
				direction="row"
				spacing={2}
				sx={{ mb: 3, justifyContent: "space-between", alignItems: "center" }}
			>
				<Typography variant="h4" component="h2">
					Personajes
				</Typography>
				<Button
					component={Link}
					to={routes.charactersNew}
					variant="contained"
					sx={primaryButtonSx}
				>
					Crear
				</Button>
			</Stack>

			<TextField
				fullWidth
				value={searchInput}
				label="Buscar por nombre"
				placeholder="Rick, Morty, Summer..."
				sx={{ mb: 3 }}
				onChange={(event) => setSearchInput(event.target.value)}
			/>

			{isPending ? (
				<Grid container spacing={2}>
					{SKELETON_KEYS.map((key) => (
						<Grid key={key} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
							<Skeleton
								variant="rounded"
								height={360}
								sx={{ borderRadius: 3 }}
							/>
						</Grid>
					))}
				</Grid>
			) : null}

			{isError ? <Alert severity="error">{error.message}</Alert> : null}

			{!isPending && !isError && characters.length === 0 ? (
				<Alert severity="info">
					{name
						? `No hay personajes que coincidan con “${name}”.`
						: "No hay personajes."}
				</Alert>
			) : null}

			{!isPending && !isError && characters.length > 0 ? (
				<>
					<Box sx={{ opacity: isPlaceholderData ? 0.7 : 1 }}>
						<Grid container spacing={2}>
							{characters.map((character) => (
								<Grid
									key={character.id}
									size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
									sx={{ display: "flex" }}
									onMouseEnter={() => previewCharacter(character)}
									onFocus={() => previewCharacter(character)}
								>
									<CharacterCard
										character={character}
										to={characterDetailPath(character.id)}
									/>
								</Grid>
							))}
						</Grid>
					</Box>

					<Stack sx={{ mt: 4, alignItems: "center" }}>
						<Pagination
							page={page}
							count={pages}
							onChange={(_event, nextPage) => {
								setSearchParams((current) => {
									const params = new URLSearchParams(current);
									if (nextPage === 1) {
										params.delete("page");
									} else {
										params.set("page", String(nextPage));
									}
									return params;
								});
							}}
							color="primary"
						/>
					</Stack>
				</>
			) : null}
		</Container>
	);
}
