import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import { Users } from "../pages/Users";

// Mock user data for testing
const mockUsers = [
  { id: 1, name: "John Doe", username: "john", email: "john@test.com" },
  { id: 2, name: "Jane Smith", username: "jane", email: "jane@test.com" },
];

// Mock fetch API to return test data
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve(mockUsers),
  })
) as unknown as typeof fetch;

// Test: verify that filtering by name works correctly
test("filters users by name", async () => {
  render(<Users />);

  // Wait for users to load
  await waitFor(() => expect(screen.getByText("John Doe")).toBeInTheDocument());

  // Find the filter input
  const input = screen.getByPlaceholderText("Filter by name…");

  // Type "Jane" to filter
  fireEvent.change(input, { target: { value: "Jane" } });

  // Verify John is hidden and Jane is visible
  expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
  expect(screen.getByText("Jane Smith")).toBeInTheDocument();
});
