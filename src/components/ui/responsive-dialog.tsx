"use client";

import type * as React from "react";
import { cn } from "cn";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";

export type ResponsiveDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  /** Hide dismissal and ignore Escape/outside close requests while a write is pending. */
  closeDisabled?: boolean;
  onOpenAutoFocus?: React.ComponentProps<typeof DialogContent>["onOpenAutoFocus"];
  onCloseAutoFocus?: React.ComponentProps<typeof DialogContent>["onCloseAutoFocus"];
};

/** Keep one dialog subtree mounted while CSS changes its presentation at 768px. */
export function ResponsiveDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  closeDisabled = false,
  onOpenAutoFocus,
  onCloseAutoFocus,
}: ResponsiveDialogProps) {
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && closeDisabled) return;
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={!closeDisabled}
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(
          "fixed inset-x-0 bottom-0 top-auto left-0 flex max-h-[92dvh] w-full max-w-none translate-x-0 translate-y-0 flex-col gap-4 overflow-y-auto rounded-t-2xl rounded-b-none border-x-0 border-t border-b-0 px-5 pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-sheet sm:max-w-none",
          "[&_[data-slot=dialog-close]]:top-3 [&_[data-slot=dialog-close]]:right-3 [&_[data-slot=dialog-close]]:flex [&_[data-slot=dialog-close]]:size-10 [&_[data-slot=dialog-close]]:items-center [&_[data-slot=dialog-close]]:justify-center [&_[data-slot=dialog-close]]:rounded-md [&_[data-slot=dialog-close]]:text-text-secondary [&_[data-slot=dialog-close]]:transition-colors [&_[data-slot=dialog-close]]:hover:bg-bg-subtle [&_[data-slot=dialog-close]]:hover:text-text-primary [&_[data-slot=dialog-close]]:focus-visible:ring-[3px] [&_[data-slot=dialog-close]]:focus-visible:ring-brand-500/15 [&_[data-slot=dialog-close]]:focus-visible:outline-none",
          "md:inset-x-auto md:top-[50%] md:right-auto md:bottom-auto md:left-[50%] md:grid md:max-h-[90dvh] md:w-full md:max-w-lg md:translate-x-[-50%] md:translate-y-[-50%] md:rounded-xl md:border md:px-6 md:pt-6 md:pb-6 md:shadow-lg",
          "md:[&_[data-slot=dialog-close]]:top-4 md:[&_[data-slot=dialog-close]]:right-4 md:[&_[data-slot=dialog-close]]:size-4 md:[&_[data-slot=dialog-close]]:rounded-xs md:[&_[data-slot=dialog-close]]:opacity-70 md:[&_[data-slot=dialog-close]]:hover:bg-transparent md:[&_[data-slot=dialog-close]]:hover:text-current",
        )}
        onOpenAutoFocus={onOpenAutoFocus}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <span
          aria-hidden="true"
          className="mx-auto block h-1 w-10 shrink-0 rounded-full bg-border-strong md:hidden"
        />
        <DialogHeader className="px-0 pt-1 pb-0 text-left">
          <DialogTitle className="pr-10 text-h2 text-text-primary md:pr-0">{title}</DialogTitle>
          {description ? (
            <DialogDescription className="text-small text-text-secondary">
              {description}
            </DialogDescription>
          ) : null}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
