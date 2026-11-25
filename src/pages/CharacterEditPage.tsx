import { Alert, Button, Container, Skeleton, Typography } from "@mui/material";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCharacter } from "../character/customHooks/useCharacter";
import { useUpdateCharacter } from "../character/customHooks/useCharacterMutations";
import type { Character } from "../character/domain/character";
import type { CharacterForm as CharacterFormValues } from "../character/domain/charaterSchema";
import { CharacterForm } from "../character/ui/CharacterForm";
import { characterDetailPath, routes } from "../routes";

function toFormValues(character: Character): CharacterFormValues {
	return {
		name: character.name,
		status: character.status,
		species: character.species,
		type: character.type,
		gender:
			character.gender === "Female" ||
			character.gender === "Male" ||
			character.gender === "Genderless"
				? character.gender
				: "unknown",
		location: character.location.name,
		image: character.image,
	};
}

export function CharacterEditPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { data: character, isPending, isError, error } = useCharacter(id);
	const updateCharacter = useUpdateCharacter(id ?? "");

	if (isPending) {
		return (
			<Container sx={{ py: 4 }}>
				<Skeleton height={48} />
				<Skeleton height={48} />
			</Container>
		);
	}

	if (isError || !character) {
		return (
			<Container sx={{ py: 4 }}>
				<Alert severity="error">{error?.message ?? "No se pudo cargar."}</Alert>
				<Button component={Link} to={routes.home} sx={{ mt: 2 }}>
					Volver
				</Button>
			</Container>
		);
	}

	return (
		<Container sx={{ py: 4 }}>
			<Button
				component={Link}
				to={characterDetailPath(character.id)}
				sx={{ mb: 2 }}
			>
				Volver
			</Button>
			<Typography variant="h4" component="h1" sx={{ mb: 2 }}>
				Editar {character.name}
			</Typography>
			<CharacterForm
				defaultValues={toFormValues(character)}
				submitLabel="Guardar"
				isSubmitting={updateCharacter.isPending}
				onSubmit={(values) => {
					updateCharacter.mutate(values, {
						onSuccess: () => {
							void navigate(characterDetailPath(character.id));
						},
					});
				}}
			/>
		</Container>
	);
}
