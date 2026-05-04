"use client";

import { cx } from "@/lib/cx";
import { Select as AntdSelect, type SelectProps } from "antd";

export type { SelectProps };

export function Select<ValueType = unknown>({
  className,
  allowClear = true,
  optionFilterProp = "label",
  ...props
}: SelectProps<ValueType>) {
  return (
    <AntdSelect<ValueType>
      allowClear={allowClear}
      optionFilterProp={optionFilterProp}
      className={cx("min-w-40", className)}
      {...props}
    />
  );
}
