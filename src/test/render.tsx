import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { type RenderResult, render } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

export function createTestQueryClient() {
	return new QueryClient({
		defaultOptions: {
			queries: { retry: false },
			mutations: { retry: false },
		},
	});
}

export function queryWrapper(queryClient: QueryClient) {
	return ({ children }: { children: ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	);
}

export function renderWithProviders(
	ui: ReactElement,
	{ route = "/", path }: { route?: string; path?: string } = {},
) {
	const queryClient = createTestQueryClient();
	const routed = path ? (
		<Routes>
			<Route path={path} element={ui} />
		</Routes>
	) : (
		ui
	);

	return {
		queryClient,
		...render(
			<QueryClientProvider client={queryClient}>
				<MemoryRouter initialEntries={[route]}>{routed}</MemoryRouter>
			</QueryClientProvider>,
		),
	};
}

export function renderRoutes(
	routes: { path: string; element: ReactElement }[],
	initialPath: string,
): RenderResult & { queryClient: QueryClient } {
	const queryClient = createTestQueryClient();
	return {
		queryClient,
		...render(
			<QueryClientProvider client={queryClient}>
				<MemoryRouter initialEntries={[initialPath]}>
					<Routes>
						{routes.map((route) => (
							<Route
								key={route.path}
								path={route.path}
								element={route.element}
							/>
						))}
					</Routes>
				</MemoryRouter>
			</QueryClientProvider>,
		),
	};
}
