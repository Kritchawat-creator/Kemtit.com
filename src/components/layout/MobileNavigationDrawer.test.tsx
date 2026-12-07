// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({ pathname: "/today", search: "" }));

import englishMessages from "@/messages/en.json";
import thaiMessages from "@/messages/th.json";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

import { MobileNavigationDrawer } from "./MobileNavigationDrawer";

const localeCases = [
  { locale: "th", messages: thaiMessages },
  { locale: "en", messages: englishMessages },
] as const;

beforeEach(() => {
  navigation.pathname = "/today";
  navigation.search = "";
});

describe("MobileNavigationDrawer localization", () => {
  it.each(localeCases)(
    "uses the visible $locale More label for the bottom trigger",
    ({ locale, messages }) => {
      render(
        <NextIntlClientProvider locale={locale} timeZone="Asia/Bangkok" messages={messages}>
          <MobileNavigationDrawer workMode={null} triggerVariant="bottomNav" />
        </NextIntlClientProvider>,
      );

      const trigger = screen.getByRole("button", { name: messages.nav.more });
      expect(trigger).toHaveTextContent(messages.nav.more);
    },
  );

  it.each(localeCases)("renders and closes with $locale labels", ({ locale, messages }) => {
    render(
      <NextIntlClientProvider locale={locale} timeZone="Asia/Bangkok" messages={messages}>
        <MobileNavigationDrawer workMode={null} />
      </NextIntlClientProvider>,
    );

    const trigger = screen.getByRole("button", { name: messages.common.menu });
    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(messages.app.name)).toBeInTheDocument();
    expect(within(dialog).getByText(messages.shell.personalOs)).toBeInTheDocument();
    expect(within(dialog).getByText(messages.shell.area)).toBeInTheDocument();
    const navigation = within(dialog).getByRole("navigation", { name: messages.a11y.mainNav });
    expect(within(navigation).getByText(messages.shell.navigate)).toBeInTheDocument();
    expect(
      within(navigation).queryByRole("link", { name: messages.nav.settings }),
    ).not.toBeInTheDocument();
    expect(within(dialog).getByRole("link", { name: messages.nav.settings })).toHaveAttribute(
      "href",
      "/settings",
    );
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(within(dialog).getByRole("button", { name: messages.common.close }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps settings in the footer and marks nested settings routes current", () => {
    navigation.pathname = "/settings/notifications";
    render(
      <NextIntlClientProvider locale="en" timeZone="Asia/Bangkok" messages={englishMessages}>
        <MobileNavigationDrawer workMode={null} />
      </NextIntlClientProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: englishMessages.common.menu }));
    const dialog = screen.getByRole("dialog");
    const settingsLink = within(dialog).getByRole("link", {
      name: englishMessages.nav.settings,
    });
    expect(settingsLink).toHaveAttribute("aria-current", "page");
  });
});
