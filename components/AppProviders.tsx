"use client";

import { antdTheme } from "@/constant/antd-theme";
import { QueryProvider } from "@/components/QueryProvider";
import { App, ConfigProvider } from "antd";
import type { ReactNode } from "react";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider theme={antdTheme}>
      <App>
        <QueryProvider>{children}</QueryProvider>
      </App>
    </ConfigProvider>
  );
}
