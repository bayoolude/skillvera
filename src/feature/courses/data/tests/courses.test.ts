import { describe, expect, it } from "vitest";
import { courses, getCourseById } from "../courses";

describe("course catalog", () => {
  it("uses a unique route id for every course", () => {
    const ids = courses.map((course) => course.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("looks up a course by its route id", () => {
    expect(getCourseById("react-apps")?.name).toBe("Build React Apps with AI");
    expect(getCourseById("missing-course")).toBeUndefined();
  });
});
