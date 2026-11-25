import { vi } from "vitest";
import type {
	Character,
	PaginatedCharacters,
} from "../character/domain/character";
import { characterPage, rick } from "./fixtures";

export function jsonResponse(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

export function emptyResponse(status = 204): Response {
	return new Response(null, { status });
}

export function deferred<T>() {
	let resolvePromise: (value: T) => void = () => {};
	const promise = new Promise<T>((resolve) => {
		resolvePromise = resolve;
	});
	return {
		promise,
		resolve(value: T) {
			resolvePromise(value);
		},
	};
}

export function stubFetch(
	handler: (url: string, init?: RequestInit) => Response | Promise<Response>,
) {
	const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) =>
		Promise.resolve(handler(String(input), init)),
	);
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

export function installCharacterFetch(
	overrides: {
		list?: PaginatedCharacters;
		character?: Character;
		created?: Character;
	} = {},
) {
	const list = overrides.list ?? characterPage([rick]);
	const character = overrides.character ?? rick;
	const created = overrides.created ?? {
		...rick,
		id: "99",
		name: "Birdperson",
	};

	return stubFetch((url, init) => {
		const method = init?.method ?? "GET";
		if (method === "DELETE") return emptyResponse();
		if (method === "POST") return jsonResponse(created);
		if (method === "PUT") return jsonResponse(character);
		if (url.includes("?")) return jsonResponse(list);
		return jsonResponse(character);
	});
}
