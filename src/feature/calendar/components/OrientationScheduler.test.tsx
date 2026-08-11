import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { OrientationScheduler } from "./OrientationScheduler";

afterEach(cleanup);

describe("OrientationScheduler", () => {
  it("confirms the group session selected by the learner", () => {
    render(
      <OrientationScheduler
        learnerName="Ada Lovelace"
        learnerEmail="ada@example.com"
      />,
    );

    const submitButton = screen.getByRole("button", {
      name: "Reserve my place",
    }) as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);

    fireEvent.click(
      screen.getByRole("radio", {
        name: /Saturday, 12 September 2026.*5:00 PM WAT/i,
      }),
    );
    expect(submitButton.disabled).toBe(false);

    fireEvent.click(submitButton);

    expect(screen.getByRole("status").textContent).toContain(
      "Saturday, 12 September 2026 at 5:00 PM WAT",
    );
  });
});
