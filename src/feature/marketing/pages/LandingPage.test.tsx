import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { LandingPage } from "./LandingPage";

vi.mock("../../auth/lib/auth-client", () => ({
  authClient: {
    useSession: () => ({
      data: {
        user: {
          id: "learner-1",
          name: "Ada Lovelace",
          email: "ada@example.com",
        },
      },
      isPending: false,
    }),
  },
}));

afterEach(cleanup);

describe("LandingPage", () => {
  it("shows authenticated actions instead of registration links", () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>,
    );

    expect(
      screen.queryByRole("link", { name: /create.*account/i }),
    ).toBeNull();
    expect(screen.getAllByRole("link", { name: /dashboard/i }).length).toBeGreaterThan(
      0,
    );
    expect(
      screen
        .getByRole("link", { name: "Choose your group session" })
        .getAttribute("href"),
    ).toBe("/calendar");
  });
});
