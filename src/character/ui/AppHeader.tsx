import { Box } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { routes } from "../../routes";

const STARFIELD = [
	"radial-gradient(1px 1px at 8% 28%, #fff 50%, transparent 52%)",
	"radial-gradient(1.4px 1.4px at 16% 72%, rgba(255,255,255,0.85) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 27% 18%, rgba(255,255,255,0.7) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 36% 64%, #fff 50%, transparent 52%)",
	"radial-gradient(1.2px 1.2px at 48% 34%, rgba(255,255,255,0.75) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 58% 82%, #fff 50%, transparent 52%)",
	"radial-gradient(1.5px 1.5px at 69% 22%, rgba(255,255,255,0.9) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 78% 58%, rgba(255,255,255,0.65) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 88% 16%, #fff 50%, transparent 52%)",
	"radial-gradient(1.3px 1.3px at 94% 74%, rgba(255,255,255,0.8) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 4% 86%, rgba(255,255,255,0.55) 50%, transparent 52%)",
	"radial-gradient(1px 1px at 52% 12%, rgba(255,255,255,0.6) 50%, transparent 52%)",
].join(",");

const electricLetter = {
	fontFamily: '"Get Schwifty", cursive',
	fontWeight: 400,
	color: "#7cefff",
	WebkitTextStroke: "1px #b6ff6a",
	paintOrder: "stroke fill",
	textShadow:
		"0 0 2px #eafff2, 0 0 8px #8dff45, 0 0 16px #3dff22, 0 0 28px rgba(40, 220, 40, 0.8)",
} as const;

export function AppHeader() {
	const { pathname } = useLocation();
	const isHome = pathname === routes.home;

	return (
		<Box
			component="header"
			sx={{
				px: 2,
				py: { xs: 3, sm: 4 },
				backgroundColor: "#071428",
				backgroundImage: STARFIELD,
			}}
		>
			<Box component={isHome ? "h1" : "div"} sx={{ m: 0 }}>
				<Box
					component={Link}
					to={routes.home}
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						columnGap: { xs: 0.75, sm: 1.5 },
						lineHeight: 0.9,
						color: "inherit",
						textDecoration: "none",
					}}
				>
					<Box
						component="span"
						sx={{
							...electricLetter,
							fontSize: "clamp(2.4rem, 8vw, 5.6rem)",
						}}
					>
						Rick
					</Box>
					<Box
						component="span"
						sx={{
							...electricLetter,
							fontSize: "clamp(1.05rem, 3.2vw, 2.15rem)",
						}}
					>
						and
					</Box>
					<Box
						component="span"
						sx={{
							...electricLetter,
							fontSize: "clamp(2.4rem, 8vw, 5.6rem)",
						}}
					>
						Morty
					</Box>
				</Box>
			</Box>
		</Box>
	);
}
