"use client";

// 全局快捷键启用组件
import { useGlobalShortcuts } from "@/lib/shortcuts";

export function KeyboardShortcuts() {
  useGlobalShortcuts();
  return null;
}
