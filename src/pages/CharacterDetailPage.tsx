import {
	Alert,
	Box,
	Button,
	Chip,
	Container,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Skeleton,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCharacter } from "../character/customHooks/useCharacter";
import { useDeleteCharacter } from "../character/customHooks/useCharacterMutations";
import { episodeNumbersFromUrls } from "../character/domain/character";
import { dangerButtonSx, primaryButtonSx } from "../character/ui/buttonSx";
import { CharacterImage } from "../character/ui/CharacterImage";
import { characterEditPath, routes } from "../routes";

function statusDotColor(status: string) {
	if (status === "Alive") return "#3dcc4a";
	if (status === "Dead") return "#d63d2e";
	return "#9e9e9e";
}

function DetailFact({
	label,
	value,
	wide = false,
}: {
	label: string;
	value: string;
	wide?: boolean;
}) {
	const text = value.trim();
	if (!text) return null;

	return (
		<Box sx={{ gridColumn: wide ? { sm: "1 / -1" } : undefined }}>
			<Typography
				variant="caption"
				component="p"
				sx={{
					m: 0,
					color: "text.secondary",
					letterSpacing: "0.04em",
					textTransform: "uppercase",
				}}
			>
				{label}
			</Typography>
			<Typography sx={{ fontWeight: 600 }}>{text}</Typography>
		</Box>
	);
}

const panelSx = {
	border: "1px solid",
	borderColor: "divider",
	borderRadius: 3,
	overflow: "hidden",
	boxShadow: "0 8px 24px rgba(7, 20, 40, 0.06)",
	bgcolor: "background.paper",
} as const;

export function CharacterDetailPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [openDelete, setOpenDelete] = useState(false);
	const { data: character, isPending, isError, error } = useCharacter(id);
	const deleteCharacter = useDeleteCharacter();

	if (isPending) {
		return (
			<Container sx={{ py: 4 }}>
				<Skeleton width={88} height={36} />
				<Skeleton
					variant="rounded"
					height={320}
					sx={{ mt: 2, borderRadius: 3 }}
				/>
			</Container>
		);
	}

	if (isError || !character) {
		const notFound = error?.message.includes("404");
		return (
			<Container sx={{ py: 4 }}>
				<Alert severity={notFound ? "warning" : "error"}>
					{notFound
						? "Ese personaje no existe."
						: (error?.message ?? "No se pudo cargar.")}
				</Alert>
				<Button component={Link} to={routes.home} sx={{ mt: 2 }}>
					Volver al listado
				</Button>
			</Container>
		);
	}

	const species = character.species.trim();
	const episodeNumbers = episodeNumbersFromUrls(character.episode);

	return (
		<Container sx={{ py: 4 }}>
			<Button component={Link} to={routes.home} sx={{ mb: 2 }}>
				Volver
			</Button>

			<Box
				sx={{
					...panelSx,
					display: "grid",
					gridTemplateColumns: { xs: "1fr", sm: "280px 1fr" },
				}}
			>
				<Box
					sx={{
						bgcolor: "action.hover",
						minHeight: 320,
						"& > img, & > .MuiBox-root": {
							width: "100%",
							height: "100%",
							minHeight: 320,
							objectFit: "cover",
						},
					}}
				>
					<CharacterImage
						key={character.id}
						src={character.image}
						alt={character.name}
						height={320}
					/>
				</Box>

				<Stack spacing={2.5} sx={{ p: { xs: 2.5, sm: 3 } }}>
					<Box>
						<Typography
							variant="h4"
							component="h1"
							sx={{ fontWeight: 700, lineHeight: 1.2 }}
						>
							{character.name}
						</Typography>
						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 1,
								mt: 1,
								color: "text.secondary",
							}}
						>
							<Box
								aria-hidden
								sx={{
									width: 8,
									height: 8,
									flexShrink: 0,
									borderRadius: "50%",
									bgcolor: statusDotColor(character.status),
								}}
							/>
							<Typography component="p" sx={{ m: 0 }}>
								<Box
									component="span"
									sx={{ color: "text.primary", fontWeight: 600 }}
								>
									{character.status}
								</Box>
								{species ? ` · ${species}` : null}
							</Typography>
						</Box>
					</Box>

					<Box
						sx={{
							display: "grid",
							gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
							gap: 2,
						}}
					>
						<DetailFact label="Género" value={character.gender} />
						<DetailFact label="Origen" value={character.origin.name} />
						<DetailFact
							label="Última ubicación"
							value={character.location.name}
							wide
						/>
						<DetailFact label="Tipo" value={character.type} />
					</Box>

					<Stack
						direction={{ xs: "column", sm: "row" }}
						spacing={1.5}
						sx={{ mt: "auto" }}
					>
						<Button
							component={Link}
							to={characterEditPath(character.id)}
							variant="contained"
							sx={primaryButtonSx}
						>
							Editar
						</Button>
						<Button
							variant="contained"
							onClick={() => setOpenDelete(true)}
							sx={dangerButtonSx}
						>
							Borrar
						</Button>
					</Stack>
				</Stack>
			</Box>

			<Box sx={{ ...panelSx, mt: 3, p: { xs: 2.5, sm: 3 } }}>
				<Typography variant="h6" component="h2" sx={{ mb: 1.5 }}>
					Episodios
				</Typography>
				{episodeNumbers.length > 0 ? (
					<Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
						{episodeNumbers.map((number) => (
							<Chip
								key={number}
								label={number}
								variant="outlined"
								size="small"
							/>
						))}
					</Box>
				) : (
					<Typography color="text.secondary">
						Este personaje no tiene episodios.
					</Typography>
				)}
			</Box>

			<Dialog
				open={openDelete}
				onClose={() => {
					if (!deleteCharacter.isPending) setOpenDelete(false);
				}}
				sx={{
					"& .MuiDialog-paper": {
						borderRadius: 3,
						maxWidth: 440,
						overflow: "hidden",
						boxShadow: "0 24px 48px rgba(7, 20, 40, 0.2)",
					},
				}}
			>
				<Box sx={{ height: 6, bgcolor: "#d63d2e" }} />
				<DialogTitle sx={{ pt: 2.5, pb: 1, fontWeight: 700 }}>
					¿Borrar a {character.name}?
				</DialogTitle>
				<DialogContent>
					<Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
						<Box
							sx={{
								width: 72,
								height: 72,
								flexShrink: 0,
								borderRadius: 2,
								overflow: "hidden",
							}}
						>
							<CharacterImage src={character.image} alt="" height={72} />
						</Box>
						<Typography color="text.secondary">
							{character.name} va a desaparecer del listado. Esta acción no se
							puede deshacer.
						</Typography>
					</Stack>
				</DialogContent>
				<DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
					<Button
						onClick={() => setOpenDelete(false)}
						disabled={deleteCharacter.isPending}
						sx={{
							borderRadius: 999,
							px: 2.5,
							fontWeight: 700,
							textTransform: "none",
							color: "text.primary",
						}}
					>
						Cancelar
					</Button>
					<Button
						variant="contained"
						disabled={deleteCharacter.isPending}
						sx={dangerButtonSx}
						onClick={() => {
							deleteCharacter.mutate(String(character.id), {
								onSuccess: () => {
									void navigate(routes.home);
								},
							});
						}}
					>
						{deleteCharacter.isPending ? "Borrando…" : "Borrar"}
					</Button>
				</DialogActions>
			</Dialog>
		</Container>
	);
}
