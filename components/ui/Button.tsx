"use client";

import { cx } from "@/lib/cx";
import { Button as AntdButton, type ButtonProps } from "antd";

export type { ButtonProps };

export function Button({ className, ...props }: ButtonProps) {
  return <AntdButton className={cx(className)} {...props} />;
}
