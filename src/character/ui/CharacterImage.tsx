import { Box } from "@mui/material";
import { useState } from "react";

type CharacterImageProps = {
	src: string;
	alt: string;
	height: number;
};

export function CharacterImage({ src, alt, height }: CharacterImageProps) {
	const [attempt, setAttempt] = useState(0);
	const [failed, setFailed] = useState(false);

	if (!src || failed) {
		return (
			<Box
				sx={{
					height,
					width: "100%",
					bgcolor: "action.hover",
				}}
			/>
		);
	}

	return (
		<Box
			key={`${src}-${attempt}`}
			component="img"
			src={src}
			alt={alt}
			height={height}
			referrerPolicy="no-referrer"
			onError={() => {
				if (attempt >= 2) {
					setFailed(true);
					return;
				}
				window.setTimeout(
					() => {
						setAttempt((current) => current + 1);
					},
					400 * (attempt + 1),
				);
			}}
			sx={{
				display: "block",
				width: "100%",
				height,
				objectFit: "cover",
			}}
		/>
	);
}
