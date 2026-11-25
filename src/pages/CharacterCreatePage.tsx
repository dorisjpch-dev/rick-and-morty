import { Button, Container, Stack, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useCreateCharacter } from "../character/customHooks/useCharacterMutations";
import { CharacterForm, emptyDefaults } from "../character/ui/CharacterForm";
import { characterDetailPath, routes } from "../routes";

export function CharacterCreatePage() {
	const navigate = useNavigate();
	const createCharacter = useCreateCharacter();

	return (
		<Container sx={{ py: 4 }}>
			<Button component={Link} to={routes.home} sx={{ mb: 2 }}>
				Volver
			</Button>
			<Stack spacing={2}>
				<Typography variant="h4" component="h1">
					Crear personaje
				</Typography>
				<CharacterForm
					defaultValues={emptyDefaults}
					submitLabel="Crear"
					isSubmitting={createCharacter.isPending}
					onSubmit={(values) => {
						createCharacter.mutate(values, {
							onSuccess: (character) => {
								void navigate(characterDetailPath(character.id));
							},
						});
					}}
				/>
			</Stack>
		</Container>
	);
}
