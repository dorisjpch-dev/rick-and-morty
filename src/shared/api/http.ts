const API_BASE = "/api";

export async function fetchApi<T>(
	path: string,
	init?: RequestInit,
): Promise<T> {
	const response = await fetch(`${API_BASE}${path}`, {
		...init,
		headers: {
			"Content-Type": "application/json",
			...init?.headers,
		},
	});

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	if (response.status === 204) {
		return undefined as T;
	}

	return response.json() as Promise<T>;
}
