import { Route, Routes } from "react-router-dom";
import { AppHeader } from "./character/ui/AppHeader";
import { CharacterCreatePage } from "./pages/CharacterCreatePage.tsx";
import { CharacterDetailPage } from "./pages/CharacterDetailPage.tsx";
import { CharacterEditPage } from "./pages/CharacterEditPage.tsx";
import { CharacterListPage } from "./pages/CharacterListPage.tsx";
import { routes } from "./routes";

function App() {
	return (
		<>
			<AppHeader />
			<Routes>
				<Route path={routes.home} element={<CharacterListPage />} />
				<Route path={routes.charactersNew} element={<CharacterCreatePage />} />
				<Route
					path={routes.characterDetails}
					element={<CharacterDetailPage />}
				/>
				<Route path={routes.characterEdit} element={<CharacterEditPage />} />
			</Routes>
		</>
	);
}

export default App;
