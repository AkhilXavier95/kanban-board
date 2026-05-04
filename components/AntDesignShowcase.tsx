"use client";

import { SearchOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Input,
  MutedText,
  SectionHeading,
  Space,
} from "@/components/ui";
import {
  useCreateDemoPostMutation,
  useDemoPostQuery,
} from "@/hooks/queries/demo-post";
import { Progress, Segmented, Typography } from "antd";

export function AntDesignShowcase() {
  const cachedPost = useDemoPostQuery(1);
  const createDemoPost = useCreateDemoPostMutation();

  return (
    <section className="space-y-4" aria-labelledby="antd-heading">
      <SectionHeading id="antd-heading" level={3}>
        Ant Design
      </SectionHeading>
      <MutedText>
        UI from <code>@/components/ui</code> wraps Ant Design with shared
        defaults. Wired with <code>@ant-design/nextjs-registry</code> for SSR
        styles.
      </MutedText>

      <Card className="w-full max-w-xl">
        <Space orientation="vertical" size="middle" className="w-full">
          <Space wrap size="middle">
            <Button type="primary">Primary</Button>
            <Button type="default">Default</Button>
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

      <Card title="Axios + React Query" className="w-full max-w-xl">
        <Space orientation="vertical" size="middle" className="w-full">
          <Typography.Text className="!text-neutral-600 dark:!text-neutral-400">
            GET uses the shared <code className="text-foreground">api</code>{" "}
            client (no success toast by default). POST shows a success toast via
            the response interceptor. Errors show an error toast unless{" "}
            <code className="text-foreground">skipErrorToast: true</code>.
          </Typography.Text>
          <div>
            <Typography.Text strong>Cached title: </Typography.Text>
            {cachedPost.isFetching ? (
              <Typography.Text type="secondary">Loading…</Typography.Text>
            ) : (
              <Typography.Text>{cachedPost.data?.title ?? "—"}</Typography.Text>
            )}
          </div>
          <Space wrap>
            <Button
              type="default"
              onClick={() => cachedPost.refetch()}
              loading={cachedPost.isFetching}
            >
              Refetch (uses cache)
            </Button>
            <Button
              type="primary"
              loading={createDemoPost.isPending}
              onClick={() => createDemoPost.mutate()}
            >
              POST demo (success toast)
            </Button>
          </Space>
        </Space>
      </Card>
    </section>
  );
}
