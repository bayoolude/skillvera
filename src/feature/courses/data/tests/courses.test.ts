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

  it("uses credible standard prices and a lower discounted price", () => {
    for (const course of courses) {
      expect(course.price.standard).toBeGreaterThanOrEqual(300_000);
      expect(course.price.discounted).toBeLessThan(course.price.standard);
    }
  });

  it("includes the complete DevOps and cloud-native pathway", () => {
    const devopsText = courses
      .filter((course) => course.track === "DevOps & Cloud Native")
      .map((course) =>
        [course.name, course.description, ...course.highlights].join(" "),
      )
      .join(" ");

    for (const technology of [
      "Linux",
      "Git",
      "networking",
      "AWS",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "Argo CD",
    ]) {
      expect(devopsText).toContain(technology);
    }
  });
});
