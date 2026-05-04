import { HomeOutlined, ProjectOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import Link from "next/link";

export const sidebarMenuItems: MenuProps["items"] = [
  {
    key: "/",
    icon: <HomeOutlined />,
    label: <Link href="/">Dashboard</Link>,
  },
  {
    key: "/board",
    icon: <ProjectOutlined />,
    label: <Link href="/board">Board</Link>,
  },
];

export function selectedMenuKeys(pathname: string): string[] {
  if (pathname === "/") {
    return ["/"];
  }
  if (pathname.startsWith("/board")) {
    return ["/board"];
  }
  return [pathname];
}
