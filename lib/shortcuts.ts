"use client";

// 全局快捷键 Hook - 支持键盘操作
import { useEffect, useCallback, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { notify } from "@/lib/toast";

interface ShortcutConfig {
  key: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  description: string;
  action: () => void;
  preventDefault?: boolean;
}

export function useGlobalShortcuts() {
  const router = useRouter();
  const pathname = usePathname();
  const shortcutsRef = useRef<ShortcutConfig[]>([]);

  // 定义快捷键
  const shortcuts: ShortcutConfig[] = [
    {
      key: "r",
      description: "刷新数据",
      action: () => {
        window.location.reload();
        notify.success("页面已刷新");
      },
    },
    {
      key: "h",
      description: "返回首页",
      action: () => {
        if (pathname !== "/") {
          router.push("/");
        }
      },
    },
    {
      key: "m",
      description: "打开模型列表",
      action: () => router.push("/models"),
    },
    {
      key: "s",
      description: "打开技能管理",
      action: () => router.push("/skills"),
    },
    {
      key: "l",
      description: "打开日志",
      action: () => router.push("/logs"),
    },
    {
      key: "c",
      description: "打开成本分析",
      action: () => router.push("/costs"),
    },
    {
      key: "p",
      description: "打开像素办公室",
      action: () => router.push("/pixel-office"),
    },
    {
      key: "?",
      shift: true,
      description: "显示快捷键帮助",
      action: () => showShortcutsHelp(shortcuts),
      preventDefault: true,
    },
    {
      key: "Escape",
      description: "关闭弹窗/返回",
      action: () => {
        // 关闭 toast
        const toastCloseButtons = document.querySelectorAll('[data-sonner-toast] button');
        if (toastCloseButtons.length > 0) {
          (toastCloseButtons[0] as HTMLButtonElement).click();
          return;
        }
        // 返回上一页
        if (pathname !== "/") {
          router.back();
        }
      },
    },
  ];

  shortcutsRef.current = shortcuts;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 忽略输入框中的快捷键
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      const matched = shortcutsRef.current.find((s) => {
        const keyMatch = e.key.toLowerCase() === s.key.toLowerCase();
        const ctrlMatch = !!s.ctrl === e.ctrlKey;
        const altMatch = !!s.alt === e.altKey;
        const shiftMatch = !!s.shift === e.shiftKey;
        return keyMatch && ctrlMatch && altMatch && shiftMatch;
      });

      if (matched) {
        if (matched.preventDefault !== false) {
          e.preventDefault();
        }
        matched.action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return shortcuts;
}

// 显示快捷键帮助
function showShortcutsHelp(shortcuts: ShortcutConfig[]) {
  const helpText = shortcuts
    .map((s) => {
      const keys: string[] = [];
      if (s.ctrl) keys.push("Ctrl");
      if (s.alt) keys.push("Alt");
      if (s.shift) keys.push("Shift");
      keys.push(s.key);
      return `\`${keys.join("+")}\` - ${s.description}`;
    })
    .join("\n");

  notify.info(
    "⌨️ 快捷键帮助",
    helpText.replace(/\n/g, " <br/> ")
  );
}

// 页面级快捷键 Hook
export function usePageShortcuts(pageShortcuts: Omit<ShortcutConfig, "preventDefault">[]) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const matched = pageShortcuts.find((s) => {
        const keyMatch = e.key.toLowerCase() === s.key.toLowerCase();
        const ctrlMatch = !!s.ctrl === e.ctrlKey;
        const altMatch = !!s.alt === e.altKey;
        const shiftMatch = !!s.shift === e.shiftKey;
        return keyMatch && ctrlMatch && altMatch && shiftMatch;
      });

      if (matched) {
        e.preventDefault();
        matched.action();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pageShortcuts]);
}
