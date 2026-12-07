import type { ReactNode } from "react";

import {
  ResponsiveDialog,
  type ResponsiveDialogProps,
} from "@/components/ui/responsive-dialog";

type Props = Pick<ResponsiveDialogProps, "onOpenAutoFocus" | "onCloseAutoFocus" | "closeDisabled"> & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
};

export function ConfirmSheet({
  open,
  onOpenChange,
  title,
  description,
  closeDisabled,
  children,
  onOpenAutoFocus,
  onCloseAutoFocus,
}: Props) {
  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      closeDisabled={closeDisabled}
      onOpenAutoFocus={onOpenAutoFocus}
      onCloseAutoFocus={onCloseAutoFocus}
    >
      {children}
    </ResponsiveDialog>
  );
}
