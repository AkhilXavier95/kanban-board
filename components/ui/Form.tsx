"use client";

import { Form as AntdForm, type FormProps as AntdFormProps } from "antd";
import type { ReactNode } from "react";

/** Narrow `children` for JSX compatibility; use raw `antd` `<Form>` for render-prop children. */
export type FormProps = Omit<AntdFormProps, "children"> & {
  children?: ReactNode;
};

/** Vertical layout default for forms. */
export function Form({ layout = "vertical", children, ...props }: FormProps) {
  return (
    <AntdForm layout={layout} {...props}>
      {children}
    </AntdForm>
  );
}
