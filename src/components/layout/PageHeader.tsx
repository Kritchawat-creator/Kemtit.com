import { getTranslations } from "next-intl/server";
import type * as React from "react";
import { cn } from "cn";
import { PageToolbar } from "@/components/layout/PageToolbar";

type Props = {
  title: string;
  titleId?: string;
  titleAddon?: React.ReactNode;
  eyebrow?: string;
  description?: string;
  meta?: string;
  breadcrumb?: string;
  actions?: React.ReactNode;
  toolbarStart?: React.ReactNode;
  toolbarEnd?: React.ReactNode;
  className?: string;
};

/**
 * Stable screen header. View, filter and period controls belong in the toolbar row,
 * regardless of which legacy toolbar props a caller still uses.
 */
export async function PageHeader({
  title,
  titleId,
  titleAddon,
  eyebrow,
  description,
  meta,
  breadcrumb,
  actions,
  toolbarStart,
  toolbarEnd,
  className,
}: Props) {
  const t = await getTranslations();

  const hasToolbar = toolbarStart != null || toolbarEnd != null;

  return (
    <header className={cn("mb-5 min-w-0", className)}>
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-[280px]">
          {eyebrow ? (
            <p className="mb-3 text-caption font-semibold tracking-[.04em] break-words text-text-secondary">
              {eyebrow}
            </p>
          ) : null}

          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <h1
              id={titleId}
              className="max-w-full min-w-0 text-[clamp(26px,3vw,36px)] leading-[1.12] font-semibold tracking-[-0.04em] break-words text-text-primary"
            >
              {title}
            </h1>
            {titleAddon}
          </div>

          {description ? (
            <p className="mt-2 max-w-3xl text-small leading-relaxed break-words text-text-secondary">
              {description}
            </p>
          ) : null}

          {breadcrumb ? (
            <p className="mt-2 flex min-w-0 flex-wrap items-center gap-1.5 text-caption break-words text-text-secondary">
              <span>{t("app.nameLatin")}</span>
              <span aria-hidden="true">›</span>
              <span className="min-w-0 font-medium text-text-primary">{breadcrumb}</span>
              {meta ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="min-w-0">{meta}</span>
                </>
              ) : null}
            </p>
          ) : null}
          {!breadcrumb && meta ? (
            <p className="mt-2 max-w-full text-caption font-medium break-words text-text-secondary">
              {meta}
            </p>
          ) : null}
        </div>

        {actions ? (
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">{actions}</div>
        ) : null}
      </div>

      {hasToolbar ? (
        <PageToolbar
          start={toolbarStart}
          end={toolbarEnd}
          className="mt-4 border-t border-border/70 pt-3"
        />
      ) : null}
    </header>
  );
}
