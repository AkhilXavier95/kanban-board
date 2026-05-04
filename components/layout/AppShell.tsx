"use client";

import { Layout, Menu, Typography } from "antd";
import { usePathname } from "next/navigation";

import type { AppShellProps } from "./app-shell.types";
import { selectedMenuKeys, sidebarMenuItems } from "./sidebar-nav.config";

const { Sider, Content, Footer } = Layout;

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  return (
    <Layout className="flex min-h-dvh flex-1 flex-col !flex-row" hasSider>
      <Sider
        breakpoint="md"
        collapsedWidth={0}
        collapsible
        theme="light"
        width={224}
        className="self-stretch min-h-dvh overflow-hidden [&_.ant-layout-sider-children]:flex [&_.ant-layout-sider-children]:h-full [&_.ant-layout-sider-children]:min-h-0 [&_.ant-layout-sider-children]:flex-col"
      >
        <div className="flex shrink-0 p-4 flex-col">
          <Typography.Text
            className="font-heading !text-base font-semibold text-foreground"
            strong
          >
            Global Crop
          </Typography.Text>
          <Typography.Text className="font-heading !text-xs font-semibold text-foreground !text-neutral-500">
            Enterprise Workspace
          </Typography.Text>
        </div>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto py-4">
          <Menu
            mode="inline"
            selectedKeys={selectedMenuKeys(pathname)}
            className="border-e-0"
            items={sidebarMenuItems}
          />
        </div>
      </Sider>
      <Layout className="flex min-h-0 min-w-0 flex-1 flex-col self-stretch">
        <header className="flex h-16 shrink-0 items-center !bg-white px-6 leading-none">
          <Typography.Text className="font-sans text-sm leading-normal text-neutral-600">
            Workspace
          </Typography.Text>
        </header>
        <Content className="flex min-h-0 flex-1 flex-col overflow-auto bg-secondary-50">
          {children}
        </Content>
        <Footer className="!bg-white shrink-0 px-4 py-3 text-center">
          <Typography.Text className="font-sans text-xs text-neutral-500">
            © {year} Kanban board · Built with Next.js
          </Typography.Text>
        </Footer>
      </Layout>
    </Layout>
  );
}
