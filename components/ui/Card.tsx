"use client";

import { cx } from "@/lib/cx";
import { Card as AntdCard, type CardProps } from "antd";

export type { CardProps };

const bodyClass = "[&_.ant-card-body]:p-5 md:[&_.ant-card-body]:p-6";

/** Ant Design Card `variant` (`outlined` | `borderless`). Defaults to outlined + design border/shadow. */
export function Card({
  variant = "outlined",
  className,
  classNames,
  ...props
}: CardProps) {
  return (
    <AntdCard
      variant={variant}
      className={cx(
        variant === "outlined" && "border-border shadow-sm",
        bodyClass,
        className,
      )}
      classNames={classNames}
      {...props}
    />
  );
}
