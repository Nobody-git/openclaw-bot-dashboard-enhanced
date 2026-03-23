"use client";

// SWR 数据获取配置 - 提升性能和用户体验
import useSWR, { SWRConfiguration, mutate } from "swr";

// 全局 SWR 配置
export const swrConfig: SWRConfiguration = {
  refreshInterval: 30000, // 30秒自动刷新
  revalidateOnFocus: true, // 切回页面时刷新
  revalidateOnReconnect: true, // 重新连接时刷新
  errorRetryCount: 3, // 错误重试3次
  dedupingInterval: 2000, // 2秒内去重
};

// 基础 fetcher
const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    const error = new Error("请求失败");
    (error as any).status = res.status;
    throw error;
  }
  return res.json();
};

// 使用 SWR 的通用 hook
export function useApi<T>(url: string | null, config?: SWRConfiguration) {
  return useSWR<T>(url, fetcher, {
    ...swrConfig,
    ...config,
  });
}

// 特定 API hooks
export function useAgents() {
  return useApi("/api/agent-status", {
    refreshInterval: 10000, // 10秒刷新一次
  });
}

export function useModels() {
  return useApi("/api/models");
}

export function useSkills() {
  return useApi("/api/skills");
}

export function useGatewayHealth() {
  return useApi("/api/gateway-health", {
    refreshInterval: 5000, // 5秒刷新一次
  });
}

export function useStats(agentId?: string) {
  const url = agentId ? `/api/stats?agent=${agentId}` : null;
  return useApi(url);
}

export function useSessions(agentId?: string) {
  const url = agentId ? `/api/sessions?agent=${agentId}` : null;
  return useApi(url);
}

// 手动刷新函数
export function refreshData(key?: string) {
  if (key) {
    mutate(key);
  } else {
    // 刷新所有数据
    mutate(() => true, undefined, { revalidate: true });
  }
}

// 带加载状态的请求 hook
export function useApiWithLoading<T>(url: string | null) {
  const { data, error, isLoading, isValidating, mutate } = useApi<T>(url);
  
  return {
    data,
    error,
    isLoading,
    isValidating,
    refresh: mutate,
    // 首次加载或正在验证
    isPending: isLoading || isValidating,
  };
}
