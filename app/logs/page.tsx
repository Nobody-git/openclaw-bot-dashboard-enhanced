"use client";

// 实时日志流模块 - WebSocket 模拟实现
import { useEffect, useRef, useState, useCallback } from "react";
import { useI18n } from "@/lib/i18n";
import { notify } from "@/lib/toast";

interface LogEntry {
  id: string;
  timestamp: number;
  level: "info" | "warn" | "error" | "success";
  source: string;
  message: string;
}

const LOG_LEVELS = {
  info: { label: "INFO", color: "text-blue-400", bg: "bg-blue-500/10" },
  warn: { label: "WARN", color: "text-yellow-400", bg: "bg-yellow-500/10" },
  error: { label: "ERROR", color: "text-red-400", bg: "bg-red-500/10" },
  success: { label: "SUCCESS", color: "text-green-400", bg: "bg-green-500/10" },
};

// 模拟日志生成器
const MOCK_LOG_SOURCES = [
  "Gateway",
  "Agent-main",
  "Agent-writer",
  "SessionManager",
  "ModelRouter",
  "SkillLoader",
  "CronScheduler",
];

const MOCK_MESSAGES = {
  info: [
    "Gateway heartbeat received",
    "Session initialized",
    "Message processed successfully",
    "Token usage updated",
    "Health check passed",
    "Config reloaded",
  ],
  warn: [
    "High memory usage detected",
    "Model response time > 2s",
    "Retrying failed request",
    "Cache miss rate high",
    "Token usage approaching limit",
  ],
  error: [
    "Failed to connect to model API",
    "Session timeout",
    "Invalid message format",
    "Gateway connection lost",
    "Skill execution failed",
  ],
  success: [
    "Model switched successfully",
    "Session recovered",
    "Config saved",
    "Skill loaded",
    "Message sent",
  ],
};

function generateMockLog(): LogEntry {
  const levels: (keyof typeof MOCK_MESSAGES)[] = ["info", "warn", "error", "success"];
  const weights = [0.6, 0.2, 0.1, 0.1]; // 60% info, 20% warn, 10% error, 10% success
  
  const random = Math.random();
  let level: keyof typeof MOCK_MESSAGES = "info";
  let cumulative = 0;
  
  for (let i = 0; i < levels.length; i++) {
    cumulative += weights[i];
    if (random <= cumulative) {
      level = levels[i];
      break;
    }
  }
  
  const messages = MOCK_MESSAGES[level];
  const message = messages[Math.floor(Math.random() * messages.length)];
  const source = MOCK_LOG_SOURCES[Math.floor(Math.random() * MOCK_LOG_SOURCES.length)];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: Date.now(),
    level,
    source,
    message,
  };
}

export default function LogsPage() {
  const { t } = useI18n();
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isStreaming, setIsStreaming] = useState(true);
  const [filter, setFilter] = useState<"all" | "info" | "warn" | "error">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 添加日志
  const addLog = useCallback((log: LogEntry) => {
    setLogs((prev) => {
      const newLogs = [...prev, log];
      // 限制最多保留 500 条
      if (newLogs.length > 500) {
        return newLogs.slice(newLogs.length - 500);
      }
      return newLogs;
    });
  }, []);

  // 启动/停止日志流
  useEffect(() => {
    if (isStreaming) {
      // 初始添加一些日志
      for (let i = 0; i < 10; i++) {
        addLog(generateMockLog());
      }
      
      intervalRef.current = setInterval(() => {
        if (Math.random() > 0.3) { // 70% 概率生成日志
          addLog(generateMockLog());
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isStreaming, addLog]);

  // 自动滚动
  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // 过滤日志
  const filteredLogs = logs.filter((log) => {
    const matchesFilter = filter === "all" || log.level === filter;
    const matchesSearch = searchQuery === "" || 
      log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.source.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const clearLogs = () => {
    setLogs([]);
    notify.success(t("logs.cleared") || "日志已清空");
  };

  const exportLogs = () => {
    const blob = new Blob(
      [JSON.stringify(logs, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `logs-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify.success(t("logs.exported") || "日志已导出");
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const getLevelStats = () => {
    const stats = { info: 0, warn: 0, error: 0, success: 0 };
    logs.forEach((log) => {
      stats[log.level]++;
    });
    return stats;
  };

  const stats = getLevelStats();

  return (
    <div className="p-6 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📜 {t("logs.title") || "实时日志"}</h1>
        <div className="flex items-center gap-2 text-sm">
          <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400">
            INFO {stats.info}
          </span>
          <span className="px-2 py-1 rounded bg-yellow-500/20 text-yellow-400">
            WARN {stats.warn}
          </span>
          <span className="px-2 py-1 rounded bg-red-500/20 text-red-400">
            ERROR {stats.error}
          </span>
        </div>
      </div>

      {/* 工具栏 */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex gap-2">
          {(["all", "info", "warn", "error"] as const).map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                filter === level
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]"
              }`}
            >
              {level === "all" ? t("logs.all") || "全部" : LOG_LEVELS[level].label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder={t("logs.search") || "搜索日志..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[200px] px-4 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm focus:border-[var(--accent)] focus:outline-none"
        />

        <div className="flex gap-2">
          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              isStreaming
                ? "bg-green-500/20 text-green-400"
                : "bg-[var(--card)] border border-[var(--border)]"
            }`}
          >
            {isStreaming ? "⏸️ " + (t("logs.pause") || "暂停") : "▶️ " + (t("logs.resume") || "继续")}
          </button>

          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              autoScroll
                ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                : "bg-[var(--card)] border border-[var(--border)]"
            }`}
          >
            {autoScroll ? "📜 " + (t("logs.autoScroll") || "自动滚动") : "🛑 " + (t("logs.manual") || "手动")}
          </button>

          <button
            onClick={clearLogs}
            className="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm hover:border-red-500/50 hover:text-red-400 transition"
          >
            🗑️ {t("logs.clear") || "清空"}
          </button>

          <button
            onClick={exportLogs}
            className="px-3 py-1.5 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm hover:border-[var(--accent)] transition"
          >
            📥 {t("logs.export") || "导出"}
          </button>
        </div>
      </div>

      {/* 日志列表 */}
      <div
        ref={logContainerRef}
        className="flex-1 overflow-y-auto rounded-xl border border-[var(--border)] bg-[#0a0e14] font-mono text-sm"
        onScroll={() => {
          if (logContainerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = logContainerRef.current;
            const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
            if (!isAtBottom && autoScroll) {
              setAutoScroll(false);
            }
          }
        }}
      >
        <div className="p-4 space-y-1">
          {filteredLogs.map((log, index) => {
            const levelStyle = LOG_LEVELS[log.level];
            return (
              <div
                key={log.id}
                className="flex gap-3 py-1 hover:bg-white/5 transition-colors"
                style={{
                  animation: index > filteredLogs.length - 5 ? "fadeIn 0.3s ease" : undefined,
                }}
              >
                <span className="text-gray-500 shrink-0 w-[80px]">{formatTime(log.timestamp)}</span>
                <span className={`shrink-0 w-[60px] px-1.5 py-0.5 rounded text-xs font-bold ${levelStyle.bg} ${levelStyle.color}`}>
                  {levelStyle.label}
                </span>
                <span className="text-cyan-400/70 shrink-0 w-[120px] truncate">[{log.source}]</span>
                <span className="text-gray-300 break-all">{log.message}</span>
              </div>
            );
          })}
          {filteredLogs.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              {searchQuery ? t("logs.noMatch") || "无匹配日志" : t("logs.noData") || "暂无日志"}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
