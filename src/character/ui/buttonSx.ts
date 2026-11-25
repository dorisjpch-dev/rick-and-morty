const pill = {
	borderRadius: 999,
	px: 2.75,
	py: 1,
	fontWeight: 700,
	textTransform: "none",
	boxShadow: "none",
} as const;

export const primaryButtonSx = {
	...pill,
	bgcolor: "#071428",
	color: "#7cefff",
	"&:hover": {
		bgcolor: "#10243f",
		boxShadow: "none",
	},
	"&.Mui-disabled": {
		bgcolor: "rgba(7, 20, 40, 0.38)",
		color: "rgba(255, 255, 255, 0.72)",
	},
} as const;

export const dangerButtonSx = {
	...pill,
	bgcolor: "#d63d2e",
	color: "#fff",
	"&:hover": {
		bgcolor: "#b43225",
		boxShadow: "none",
	},
	"&.Mui-disabled": {
		bgcolor: "rgba(214, 61, 46, 0.38)",
		color: "rgba(255, 255, 255, 0.72)",
	},
} as const;
