"use client";

import { Empty as AntdEmpty, type EmptyProps } from "antd";

export type { EmptyProps };

export function Empty(props: EmptyProps) {
  return <AntdEmpty {...props} />;
}
