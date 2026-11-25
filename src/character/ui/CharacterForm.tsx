import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
	type CharacterForm as CharacterFormValues,
	characterFormSchema,
} from "../domain/charaterSchema";
import { primaryButtonSx } from "./buttonSx";

type CharacterFormProps = {
	defaultValues: CharacterFormValues;
	submitLabel: string;
	isSubmitting: boolean;
	onSubmit: (values: CharacterFormValues) => void;
};

const emptyDefaults: CharacterFormValues = {
	name: "",
	status: "Alive",
	species: "",
	type: "",
	gender: "unknown",
	location: "",
	image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
};

const fieldSx = {
	"& .MuiOutlinedInput-root": { borderRadius: 2 },
};

function ImagePreview({ src }: { src: string }) {
	const [failed, setFailed] = useState(false);

	if (!src.trim() || failed) {
		return (
			<Box
				sx={{
					width: 96,
					height: 96,
					borderRadius: 2,
					bgcolor: "action.hover",
				}}
			/>
		);
	}

	return (
		<Box
			component="img"
			src={src}
			alt="Vista previa"
			referrerPolicy="no-referrer"
			onError={() => setFailed(true)}
			sx={{
				width: 96,
				height: 96,
				objectFit: "cover",
				borderRadius: 2,
				display: "block",
			}}
		/>
	);
}

export function CharacterForm({
	defaultValues,
	submitLabel,
	isSubmitting,
	onSubmit,
}: CharacterFormProps) {
	const { control, handleSubmit, watch } = useForm<CharacterFormValues>({
		resolver: zodResolver(characterFormSchema),
		defaultValues,
	});
	const imageUrl = watch("image");

	return (
		<Box
			component="form"
			onSubmit={handleSubmit(onSubmit)}
			sx={{
				maxWidth: 720,
				p: { xs: 2.5, sm: 3 },
				border: "1px solid",
				borderColor: "divider",
				borderRadius: 3,
				boxShadow: "0 8px 24px rgba(7, 20, 40, 0.06)",
				bgcolor: "background.paper",
			}}
		>
			<Box
				sx={{
					display: "grid",
					gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
					gap: 2,
				}}
			>
				<Box sx={{ gridColumn: { sm: "1 / -1" } }}>
					<Controller
						name="name"
						control={control}
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								fullWidth
								label="Nombre"
								sx={fieldSx}
								error={Boolean(fieldState.error)}
								helperText={fieldState.error?.message}
							/>
						)}
					/>
				</Box>
				<Controller
					name="status"
					control={control}
					render={({ field, fieldState }) => (
						<TextField
							{...field}
							select
							fullWidth
							label="Estado"
							sx={fieldSx}
							error={Boolean(fieldState.error)}
							helperText={fieldState.error?.message}
						>
							<MenuItem value="Alive">Alive</MenuItem>
							<MenuItem value="Dead">Dead</MenuItem>
							<MenuItem value="unknown">unknown</MenuItem>
						</TextField>
					)}
				/>
				<Controller
					name="gender"
					control={control}
					render={({ field, fieldState }) => (
						<TextField
							{...field}
							select
							fullWidth
							label="Género"
							sx={fieldSx}
							error={Boolean(fieldState.error)}
							helperText={fieldState.error?.message}
						>
							<MenuItem value="Female">Female</MenuItem>
							<MenuItem value="Male">Male</MenuItem>
							<MenuItem value="Genderless">Genderless</MenuItem>
							<MenuItem value="unknown">unknown</MenuItem>
						</TextField>
					)}
				/>
				<Controller
					name="species"
					control={control}
					render={({ field, fieldState }) => (
						<TextField
							{...field}
							fullWidth
							label="Especie"
							sx={fieldSx}
							error={Boolean(fieldState.error)}
							helperText={fieldState.error?.message}
						/>
					)}
				/>
				<Controller
					name="type"
					control={control}
					render={({ field, fieldState }) => (
						<TextField
							{...field}
							fullWidth
							label="Tipo (opcional)"
							sx={fieldSx}
							error={Boolean(fieldState.error)}
							helperText={fieldState.error?.message}
						/>
					)}
				/>
				<Box sx={{ gridColumn: { sm: "1 / -1" } }}>
					<Controller
						name="location"
						control={control}
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								fullWidth
								label="Última ubicación"
								sx={fieldSx}
								error={Boolean(fieldState.error)}
								helperText={fieldState.error?.message}
							/>
						)}
					/>
				</Box>
				<Box
					sx={{
						gridColumn: { sm: "1 / -1" },
						display: "grid",
						gridTemplateColumns: { xs: "1fr", sm: "1fr 96px" },
						gap: 2,
						alignItems: "start",
					}}
				>
					<Controller
						name="image"
						control={control}
						render={({ field, fieldState }) => (
							<TextField
								{...field}
								fullWidth
								label="URL de la imagen"
								sx={fieldSx}
								error={Boolean(fieldState.error)}
								helperText={fieldState.error?.message}
							/>
						)}
					/>
					<Box>
						<Typography
							variant="caption"
							component="p"
							sx={{
								m: 0,
								mb: 0.5,
								color: "text.secondary",
								letterSpacing: "0.04em",
								textTransform: "uppercase",
							}}
						>
							Vista previa
						</Typography>
						<ImagePreview key={imageUrl} src={imageUrl} />
					</Box>
				</Box>
			</Box>
			<Button
				type="submit"
				variant="contained"
				disabled={isSubmitting}
				sx={{ ...primaryButtonSx, mt: 3 }}
			>
				{submitLabel}
			</Button>
		</Box>
	);
}

export { emptyDefaults };
