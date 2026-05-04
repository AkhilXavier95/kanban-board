"use client";

import { antdTheme } from "@/constant/antd-theme";
import { ConfigProvider } from "antd";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>;
}
