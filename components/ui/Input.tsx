"use client";

import { cx } from "@/lib/cx";
import { Input as AntdInput, type InputProps } from "antd";
import type { ComponentProps } from "react";

export type { InputProps };

export function Input({ className, allowClear = true, ...props }: InputProps) {
  return (
    <AntdInput allowClear={allowClear} className={cx(className)} {...props} />
  );
}

export type TextAreaProps = ComponentProps<typeof AntdInput.TextArea>;

export function TextArea({
  className,
  allowClear = true,
  ...props
}: TextAreaProps) {
  return (
    <AntdInput.TextArea
      allowClear={allowClear}
      className={cx(className)}
      {...props}
    />
  );
}
