"use client";

import { SearchOutlined } from "@ant-design/icons";
import {
  useCreateDemoPostMutation,
  useDemoPostQuery,
} from "@/hooks/queries/demo-post";
import {
  Button,
  Card,
  Input,
  Progress,
  Segmented,
  Space,
  Typography,
} from "antd";

export function AntDesignShowcase() {
  const cachedPost = useDemoPostQuery(1);
  const createDemoPost = useCreateDemoPostMutation();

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

      <Card
        className="border-border shadow-sm [&_.ant-card-body]:p-6"
        title="Axios + React Query"
      >
        <Space direction="vertical" size="middle" className="w-full max-w-xl">
          <Typography.Text type="secondary">
            GET uses the shared <code>api</code> client (no success toast by
            default). POST shows a success toast via the response interceptor.
            Errors show an error toast unless <code>skipErrorToast: true</code>.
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
