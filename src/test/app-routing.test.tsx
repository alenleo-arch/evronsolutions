import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { PROJECT_COUNT, PROJECTS, SERVICES, TEAM } from "@/routes/index";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the delivered-project statistic at the requested six", () => {
    expect(PROJECT_COUNT).toBe(6);
  });

  it("lists Zone My Fashion as the featured e-commerce project", () => {
    const latestProject = PROJECTS.find((project) => project.name === "Zone My Fashion");

    expect(latestProject?.url).toBe("https://zonemyfashion.in");
    expect(latestProject?.featured).toBe(true);
    expect(SERVICES.some((service) => service.title === "E-commerce Website")).toBe(true);
  });

  it("includes Kishore Venkat with his requested roles and social profiles", () => {
    const kishore = TEAM.find((member) => member.name === "Kishore Venkat");

    expect(kishore).toBeDefined();
    expect(kishore?.skills).toEqual(
      expect.arrayContaining([
        "Frontend Developer",
        "Network Analyst",
        "Videography",
        "Editing",
        "Database Management",
      ]),
    );
    expect(kishore?.links).toEqual(
      expect.arrayContaining([
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/kishorevenkat987?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        },
        {
          label: "Instagram",
          href: "https://www.instagram.com/k1shr_?dmpr=MW0zaTM1N3hzeTU1NA==",
        },
      ]),
    );
  });
});
