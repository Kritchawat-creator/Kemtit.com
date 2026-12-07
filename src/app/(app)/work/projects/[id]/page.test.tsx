// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getMe: vi.fn(),
  getProjectDetail: vi.fn(),
  listParentCandidates: vi.fn(),
}));

vi.mock("next-intl/server", () => ({
  getLocale: async () => "en",
  getTranslations: async () => (key: string) => key,
}));
vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
  notFound: vi.fn(),
  useRouter: () => ({ refresh: vi.fn() }),
}));
vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));
vi.mock("@/core/goals/queries", () => ({ listParentCandidates: mocks.listParentCandidates }));
vi.mock("@/core/profile/queries", () => ({ getMe: mocks.getMe }));
vi.mock("@/core/profile/work-modes", () => ({ workModeFromProfile: () => "personal" }));
vi.mock("@/core/projects/queries", () => ({ getProjectDetail: mocks.getProjectDetail }));
vi.mock("@/components/layout/PageHeader", () => ({ PageHeader: () => <header /> }));
vi.mock("@/components/domain/EmptyState", () => ({ EmptyState: () => null }));
vi.mock("@/components/domain/TaskList", () => ({ TaskList: () => <ul data-testid="task-list" /> }));
vi.mock("@/components/projects/ProjectArchiveButton", () => ({
  ProjectArchiveButton: () => null,
}));
vi.mock("@/components/domain/DatePicker", () => ({
  DatePicker: ({ id }: { id: string }) => <input id={id} />,
}));

import ProjectDetailPage from "./page";
import englishMessages from "@/messages/en.json";

const longGoalTitle = `QA43 ${"LongUnbrokenTitle".repeat(7)}`;

describe("ProjectDetailPage narrow layout", () => {
  beforeEach(() => {
    mocks.getMe.mockResolvedValue({ profile: { work_mode: "personal", active_persona: null } });
    mocks.getProjectDetail.mockResolvedValue({
      project: {
        id: "project-1",
        title: "Project",
        description: null,
        domain: "work",
        goal_id: null,
        target_date: null,
      },
      tasks: [{ key: "task-1" }],
      progress: { completed: 0, total: 1 },
      plannedMinutes: 0,
    });
    mocks.listParentCandidates.mockResolvedValue([
      { id: "goal-1", title: longGoalTitle, domain: "work" },
    ]);
  });

  it("keeps the project grid, edit form, and native goal select within the page width", async () => {
    const page = await ProjectDetailPage({
      params: Promise.resolve({ id: "project-1" }),
      searchParams: Promise.resolve({}),
    });
    const { container } = render(
      <NextIntlClientProvider locale="en" messages={englishMessages}>
        {page}
      </NextIntlClientProvider>,
    );

    const layout = container.querySelector(".grid.min-w-0.grid-cols-1");
    const aside = layout?.querySelector(":scope > aside");
    const tasks = layout?.querySelector(":scope > section");
    const form = container.querySelector("form");
    const goalSelect = container.querySelector<HTMLSelectElement>("#project-goal");

    expect(layout).toBeInTheDocument();
    expect(aside).toHaveClass("min-w-0");
    expect(tasks).toHaveClass("min-w-0");
    expect(form).toHaveClass("min-w-0");
    expect(goalSelect).toHaveClass("min-w-0", "max-w-full");
    expect(goalSelect?.querySelector("option[value='goal-1']")).toHaveTextContent(longGoalTitle);
  });
});
