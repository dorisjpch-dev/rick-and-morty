import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CharacterImage } from "./CharacterImage";

describe("CharacterImage", () => {
	it("no muestra una imagen si no hay src", () => {
		render(<CharacterImage src="" alt="Rick" height={100} />);

		expect(screen.queryByRole("img")).not.toBeInTheDocument();
	});

	it("muestra la imagen con su src y su texto alternativo", () => {
		render(
			<CharacterImage
				src="https://example.com/rick.png"
				alt="Rick"
				height={120}
			/>,
		);

		const image = screen.getByRole("img", { name: "Rick" });
		expect(image).toHaveAttribute("src", "https://example.com/rick.png");
		expect(image).toHaveAttribute("referrerpolicy", "no-referrer");
	});

	it("reintenta dos veces y después deja el recuadro vacío", () => {
		vi.useFakeTimers();
		render(
			<CharacterImage
				src="https://example.com/rick.png"
				alt="Rick"
				height={100}
			/>,
		);

		fireEvent.error(screen.getByRole("img", { name: "Rick" }));
		expect(screen.getByRole("img", { name: "Rick" })).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(400);
		});
		fireEvent.error(screen.getByRole("img", { name: "Rick" }));

		act(() => {
			vi.advanceTimersByTime(800);
		});
		fireEvent.error(screen.getByRole("img", { name: "Rick" }));

		expect(screen.queryByRole("img", { name: "Rick" })).not.toBeInTheDocument();
	});
});
