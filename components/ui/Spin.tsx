"use client";

import { cx } from "@/lib/cx";
import { Spin as AntdSpin, type SpinProps } from "antd";

export type { SpinProps };

export function Spin({ className, size = "large", ...props }: SpinProps) {
  return <AntdSpin size={size} className={cx(className)} {...props} />;
}
