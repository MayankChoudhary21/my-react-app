import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

describe("test rendering of the counter component", () => {
  it("should render the counter component", () => {
    render(<Counter />);
    const counterElement = screen.getByTestId("counter");
    expect(counterElement).toBeInTheDocument();
  });

  it("should have the increment button being enabled. ", () => {
    render(<Counter />);
    const incrementButton = screen.getByText("Increment");
    expect(incrementButton).toBeInTheDocument();
    expect(incrementButton).toBeEnabled();
  });

  it("should have the decrement button. ", () => {
    render(<Counter />);

    const decrementButton = screen.getByText("Decrement");
    expect(decrementButton).toBeInTheDocument();
  });
});

describe("Counter component functionality.", () => {
  it("should increment count", () => {
    render(<Counter />);
    fireEvent.click(screen.getByTestId("increment-btn"));
    expect(screen.getByText("Counter: 1")).toBeInTheDocument();
  });
  it("should decrement count", () => {
    render(<Counter />);
    fireEvent.click(screen.getByTestId("decrement-btn"));
    expect(screen.getByText("Counter: 0")).toBeInTheDocument();
  });
});

describe("enabling and disabling of buttons.", () => {
  it("should disable decrement button when count is 0", () => {
    render(<Counter />);
    const decrementButton = screen.getByTestId("decrement-btn");
    expect(decrementButton).toBeDisabled();
  });

  it("should enable decrement button after increment", () => {
    render(<Counter />);
    const incrementButton = screen.getByTestId("increment-btn");
    const decrementButton = screen.getByTestId("decrement-btn");

    fireEvent.click(incrementButton);
    expect(decrementButton).toBeEnabled();
  });
});