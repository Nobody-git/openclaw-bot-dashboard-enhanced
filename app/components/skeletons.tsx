"use client";

// 骨架屏组件 - 提升加载体验

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-[var(--border)] rounded ${className}`}
      style={{
        background: "linear-gradient(90deg, var(--border) 25%, var(--card) 50%, var(--border) 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.5s infinite",
      }}
    />
  );
}

// Agent 卡片骨架屏
export function AgentCardSkeleton() {
  return (
    <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div className="flex-1">
          <Skeleton className="w-24 h-5 mb-2" />
          <Skeleton className="w-32 h-4" />
        </div>
        <Skeleton className="w-16 h-6 rounded-full" />
      </div>
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--border)]">
        <Skeleton className="h-8" />
        <Skeleton className="h-8" />
        <Skeleton className="h-8" />
      </div>
    </div>
  );
}

// 统计卡片骨架屏
export function StatCardSkeleton() {
  return (
    <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <div className="flex justify-between items-start mb-2">
        <Skeleton className="w-20 h-4" />
        <Skeleton className="w-8 h-8 rounded-lg" />
      </div>
      <Skeleton className="w-16 h-8 mb-1" />
      <Skeleton className="w-24 h-4" />
    </div>
  );
}

// 模型列表骨架屏
export function ModelListSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="p-4 rounded-lg border border-[var(--border)] bg-[var(--card)]">
          <div className="flex items-center gap-4">
            <Skeleton className="w-10 h-10 rounded-lg" />
            <div className="flex-1">
              <Skeleton className="w-40 h-5 mb-2" />
              <Skeleton className="w-64 h-4" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="w-16 h-8 rounded" />
              <Skeleton className="w-16 h-8 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// 技能卡片骨架屏
export function SkillCardSkeleton() {
  return (
    <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--card)]">
      <div className="flex items-center gap-3 mb-2">
        <Skeleton className="w-8 h-8 rounded" />
        <Skeleton className="w-24 h-5" />
      </div>
      <Skeleton className="w-full h-4" />
    </div>
  );
}

// 表格骨架屏
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      <div className="flex gap-4 p-3 border-b border-[var(--border)]">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="flex-1 h-4" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 p-3">
          {[1, 2, 3, 4, 5].map((j) => (
            <Skeleton key={j} className="flex-1 h-4" />
          ))}
        </div>
      ))}
    </div>
  );
}

// 添加 shimmer 动画样式
export const shimmerStyles = `
  @keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;
