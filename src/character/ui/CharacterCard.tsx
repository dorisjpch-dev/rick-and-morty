import {
	Box,
	Card,
	CardActionArea,
	CardContent,
	Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import type { Character } from "../domain/character";
import { CharacterImage } from "./CharacterImage";

type CharacterCardProps = {
	character: Character;
	to: string;
};

function statusDotColor(status: Character["status"] | undefined) {
	switch (status) {
		case "Alive":
			return "#3dcc4a";
		case "Dead":
			return "#d63d2e";
		default:
			return "#9e9e9e";
	}
}

export function CharacterCard({ character, to = "/" }: CharacterCardProps) {
	const species = character.species.trim();
	const location = character.location.name.trim();

	return (
		<Card
			elevation={0}
			sx={{
				height: "100%",
				width: "100%",
				display: "flex",
				flexDirection: "column",
				overflow: "hidden",
				borderRadius: 3,
				border: "1px solid",
				borderColor: "divider",
				boxShadow: "0 8px 24px rgba(7, 20, 40, 0.06)",
				transition: "transform 180ms ease, box-shadow 180ms ease",
				"&:hover": {
					transform: "translateY(-4px)",
					boxShadow: "0 16px 32px rgba(7, 20, 40, 0.12)",
				},
			}}
		>
			<CardActionArea
				component={Link}
				to={to}
				sx={{
					height: "100%",
					display: "flex",
					flexDirection: "column",
					alignItems: "stretch",
				}}
			>
				<CharacterImage
					key={character.id}
					src={character.image}
					alt={character.name}
					height={210}
				/>
				<CardContent
					sx={{
						flexGrow: 1,
						display: "flex",
						flexDirection: "column",
						gap: 1.25,
						"&:last-child": { pb: 2 },
					}}
				>
					<Typography
						variant="h6"
						component="h2"
						sx={{
							fontWeight: 700,
							lineHeight: 1.25,
							display: "-webkit-box",
							WebkitLineClamp: 2,
							WebkitBoxOrient: "vertical",
							overflow: "hidden",
						}}
					>
						{character.name}
					</Typography>
					<Box
						sx={{
							display: "flex",
							alignItems: "center",
							gap: 1,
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
						<Typography variant="body2" component="p" sx={{ m: 0 }}>
							<Box
								component="span"
								sx={{ color: "text.primary", fontWeight: 600 }}
							>
								{character.status}
							</Box>
							{species ? ` · ${species}` : null}
						</Typography>
					</Box>
					{location ? (
						<Box>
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
								Última ubicación
							</Typography>
							<Typography variant="body2" sx={{ fontWeight: 600 }}>
								{location}
							</Typography>
						</Box>
					) : null}
				</CardContent>
			</CardActionArea>
		</Card>
	);
}
