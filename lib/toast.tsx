"use client";

// Toast 提示配置 - 使用 Sonner
import { Toaster as SonnerToaster } from "sonner";

export function Toaster() {
  return (
    <SonnerToaster
      position="top-right"
      toastOptions={{
        style: {
          background: "var(--card)",
          color: "var(--text)",
          border: "1px solid var(--border)",
        },
      }}
    />
  );
}

// 重新导出 toast 方法
export { toast } from "sonner";

// 封装常用提示
export const notify = {
  success: (message: string, description?: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    toast.success(message, {
      description,
      icon: "✅",
    });
  },
  
  error: (message: string, description?: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    toast.error(message, {
      description,
      icon: "❌",
    });
  },
  
  info: (message: string, description?: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    toast.info(message, {
      description,
      icon: "ℹ️",
    });
  },
  
  warning: (message: string, description?: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    toast.warning(message, {
      description,
      icon: "⚠️",
    });
  },
  
  loading: (message: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    return toast.loading(message, {
      icon: "⏳",
    });
  },
  
  dismiss: (toastId: string) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { toast } = require("sonner");
    toast.dismiss(toastId);
  },
  
  // 操作成功提示
  actionSuccess: (action: string) => {
    notify.success(`${action}成功`);
  },
  
  // 操作失败提示
  actionError: (action: string, error?: string) => {
    notify.error(`${action}失败`, error);
  },
  
  // API 错误提示
  apiError: (status: number, message?: string) => {
    const statusMap: Record<number, string> = {
      400: "请求参数错误",
      401: "未授权，请检查配置",
      403: "禁止访问",
      404: "资源不存在",
      500: "服务器内部错误",
      502: "网关错误",
      503: "服务不可用",
    };
    notify.error(statusMap[status] || `请求失败 (${status})`, message);
  },
};
