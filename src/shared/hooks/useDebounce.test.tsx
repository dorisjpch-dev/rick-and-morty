import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDebounce } from "./useDebounce";

function Probe({ value }: { value: string }) {
	const debounced = useDebounce(value, 300);
	return <span>{debounced}</span>;
}

describe("useDebounce", () => {
	it("publica el valor recién cuando pasa el delay", () => {
		vi.useFakeTimers();
		const view = render(<Probe value="rick" />);

		view.rerender(<Probe value="a" />);
		act(() => {
			vi.advanceTimersByTime(200);
		});
		view.rerender(<Probe value="morty" />);
		act(() => {
			vi.advanceTimersByTime(299);
		});
		expect(screen.getByText("rick")).toBeInTheDocument();

		act(() => {
			vi.advanceTimersByTime(1);
		});
		expect(screen.getByText("morty")).toBeInTheDocument();
	});
});
