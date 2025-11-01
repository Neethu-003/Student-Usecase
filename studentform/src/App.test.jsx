import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { test, expect } from "vitest";
import App from "./App";

test("renders all input fields", () => {
  render(<App />);
  expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/Age/i)).toBeInTheDocument();
});

test("shows validation errors for invalid inputs", () => {
  render(<App />);
  const submitButton = screen.getByText(/Submit/i);
  fireEvent.click(submitButton);

  expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
  expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
  expect(screen.getByText(/Age is required/i)).toBeInTheDocument();
});

test("accepts valid input and shows success message", () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: "Neethu" } });
  fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "neethu@gmail.com" } });
  fireEvent.change(screen.getByLabelText(/Age/i), { target: { value: "20" } });

  fireEvent.click(screen.getByText(/Submit/i));

  expect(screen.getByText(/Student registered successfully/i)).toBeInTheDocument();
});
