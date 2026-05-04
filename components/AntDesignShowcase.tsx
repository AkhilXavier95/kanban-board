"use client";

import { SearchOutlined } from "@ant-design/icons";
import { Button, Card, Input, Progress, Segmented, Space } from "antd";

export function AntDesignShowcase() {
  return (
    <section className="space-y-4" aria-labelledby="antd-heading">
      <h2
        id="antd-heading"
        className="font-heading text-xl font-semibold text-foreground"
      >
        Ant Design
      </h2>
      <p className="max-w-2xl text-neutral-600 dark:text-neutral-400">
        Wired with{" "}
        <code className="text-foreground">@ant-design/nextjs-registry</code> for
        SSR styles and <code className="text-foreground">ConfigProvider</code>{" "}
        themed to match your palette.
      </p>
      <Card className="border-border shadow-sm [&_.ant-card-body]:p-6">
        <Space direction="vertical" size="middle" className="w-full max-w-xl">
          <Space wrap size="middle">
            <Button type="primary">Primary</Button>
            <Button>Default</Button>
            <Button danger type="primary">
              Primary danger
            </Button>
          </Space>
          <Input
            suffix={<SearchOutlined className="text-neutral-400" />}
            placeholder="Search"
          />
          <Segmented<string>
            options={["Board", "List", "Timeline"]}
            defaultValue="Board"
          />
          <Progress
            percent={72}
            strokeColor={{ "0%": "#2563eb", "100%": "#60a5fa" }}
          />
        </Space>
      </Card>
    </section>
  );
}
