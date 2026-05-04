"use client";

import { cx } from "@/lib/cx";
import { Typography as AntdTypography } from "antd";
import type { ReactNode } from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5;

export function PageHeading({
  children,
  className,
  level = 2,
  id,
}: {
  children: ReactNode;
  className?: string;
  level?: HeadingLevel;
  id?: string;
}) {
  return (
    <AntdTypography.Title
      id={id}
      level={level}
      className={cx(
        "font-heading !mb-4 tracking-tight !text-foreground",
        className,
      )}
    >
      {children}
    </AntdTypography.Title>
  );
}

export function SectionHeading({
  children,
  className,
  level = 4,
  id,
}: {
  children: ReactNode;
  className?: string;
  level?: HeadingLevel;
  id?: string;
}) {
  return (
    <AntdTypography.Title
      id={id}
      level={level}
      className={cx(
        "font-heading !mb-3 tracking-tight !text-foreground",
        className,
      )}
    >
      {children}
    </AntdTypography.Title>
  );
}

export function MutedText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <AntdTypography.Paragraph
      className={cx(
        "!mb-0 max-w-2xl !text-neutral-600 dark:!text-neutral-400",
        "[&_code]:rounded-sm [&_code]:bg-surface-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:!text-foreground",
        className,
      )}
    >
      {children}
    </AntdTypography.Paragraph>
  );
}
