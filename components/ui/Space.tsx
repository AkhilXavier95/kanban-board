"use client";

import { Space as AntdSpace, type SpaceProps } from "antd";

export type { SpaceProps };

export function Space({ size = "middle", ...props }: SpaceProps) {
  return <AntdSpace size={size} {...props} />;
}
