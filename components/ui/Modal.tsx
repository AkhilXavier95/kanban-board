"use client";

import { Modal as AntdModal, type ModalProps } from "antd";

export type { ModalProps };

export function Modal({
  centered = true,
  maskClosable = true,
  keyboard = true,
  width = 520,
  ...props
}: ModalProps) {
  return (
    <AntdModal
      centered={centered}
      maskClosable={maskClosable}
      keyboard={keyboard}
      width={width}
      {...props}
    />
  );
}
