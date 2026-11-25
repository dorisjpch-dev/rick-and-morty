export const routes = {
	home: "/",
	charactersNew: "/characters/new",
	characterDetails: "/characters/:id",
	characterEdit: "/characters/:id/edit",
} as const;

export function characterDetailPath(id: string | number) {
	return `/characters/${id}`;
}

export function characterEditPath(id: string | number) {
	return `/characters/${id}/edit`;
}
