export const characterKeys = {
	all: ["characters"] as const,
	list: (page: number, name = "") =>
		["characters", "list", page, name] as const,
	detail: (id: string) => ["characters", "detail", id] as const,
};
