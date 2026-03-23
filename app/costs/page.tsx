"use client";

// 成本分析模块 - Token 消耗统计和费用分析
import { useState, useMemo } from "react";
import { useI18n } from "@/lib/i18n";
import { useAgents, useModels } from "@/lib/swr-hooks";
import { AgentCardSkeleton, StatCardSkeleton } from "@/app/components/skeletons";
import { notify } from "@/lib/toast";

// 模型单价配置 (per 1M tokens)
const MODEL_PRICING: Record<string, { input: number; output: number; currency: string }> = {
  "gpt-4": { input: 30, output: 60, currency: "USD" },
  "gpt-4-turbo": { input: 10, output: 30, currency: "USD" },
  "gpt-3.5-turbo": { input: 0.5, output: 1.5, currency: "USD" },
  "claude-3-opus": { input: 15, output: 75, currency: "USD" },
  "claude-3-sonnet": { input: 3, output: 15, currency: "USD" },
  "claude-3-haiku": { input: 0.25, output: 1.25, currency: "USD" },
  "kimi-k2.5": { input: 0.5, output: 2, currency: "USD" },
  "kimi-coding/k2p5": { input: 0.5, output: 2, currency: "USD" },
  "gemini-pro": { input: 0.5, output: 1.5, currency: "USD" },
  "gemini-ultra": { input: 3.5, output: 10.5, currency: "USD" },
  default: { input: 1, output: 3, currency: "USD" },
};

interface CostData {
  modelId: string;
  inputTokens: number;
  outputTokens: number;
  totalCost: number;
}

function getModelPricing(modelId: string) {
  const pricing = MODEL_PRICING[modelId] || MODEL_PRICING.default;
  return pricing;
}

function calculateCost(modelId: string, inputTokens: number, outputTokens: number): number {
  const pricing = getModelPricing(modelId);
  const inputCost = (inputTokens / 1000000) * pricing.input;
  const outputCost = (outputTokens / 1000000) * pricing.output;
  return inputCost + outputCost;
}

export default function CostsPage() {
  const { t } = useI18n();
  const { data: agents, isLoading: agentsLoading } = useAgents();
  const { data: models } = useModels();
  const [timeRange, setTimeRange] = useState<"day" | "week" | "month">("week");

  // 模拟统计数据
  const costData: CostData[] = useMemo(() => {
    if (!agents) return [];
    return agents.map((agent: any) => {
      const session = agent.session || {};
      const inputTokens = session.totalTokens ? session.totalTokens * 0.7 : 0;
      const outputTokens = session.totalTokens ? session.totalTokens * 0.3 : 0;
      return {
        modelId: agent.model,
        inputTokens: Math.round(inputTokens),
        outputTokens: Math.round(outputTokens),
        totalCost: calculateCost(agent.model, inputTokens, outputTokens),
      };
    });
  }, [agents]);

  const stats = useMemo(() => {
    const totalCost = costData.reduce((sum, d) => sum + d.totalCost, 0);
    const totalTokens = costData.reduce((sum, d) => sum + d.inputTokens + d.outputTokens, 0);
    const avgCostPer1k = totalTokens > 0 ? (totalCost / totalTokens) * 1000 : 0;
    
    // 找出最贵的模型
    const mostExpensive = costData.reduce((max, d) => 
      d.totalCost > max.totalCost ? d : max, costData[0] || { modelId: "", totalCost: 0 }
    );

    return { totalCost, totalTokens, avgCostPer1k, mostExpensive };
  }, [costData]);

  // 按模型分组统计
  const modelCosts = useMemo(() => {
    const grouped: Record<string, CostData> = {};
    costData.forEach((d) => {
      if (!grouped[d.modelId]) {
        grouped[d.modelId] = { modelId: d.modelId, inputTokens: 0, outputTokens: 0, totalCost: 0 };
      }
      grouped[d.modelId].inputTokens += d.inputTokens;
      grouped[d.modelId].outputTokens += d.outputTokens;
      grouped[d.modelId].totalCost += d.totalCost;
    });
    return Object.values(grouped).sort((a, b) => b.totalCost - a.totalCost);
  }, [costData]);

  const handleExport = () => {
    const data = {
      timeRange,
      stats,
      modelCosts,
      exportTime: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cost-report-${timeRange}-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify.success(t("costs.exportSuccess") || "导出成功");
  };

  if (agentsLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">💰 {t("costs.title") || "成本分析"}</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1, 2, 3, 4].map((i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">💰 {t("costs.title") || "成本分析"}</h1>
        <div className="flex gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-sm"
          >
            <option value="day">{t("costs.today") || "今日"}</option>
            <option value="week">{t("costs.thisWeek") || "本周"}</option>
            <option value="month">{t("costs.thisMonth") || "本月"}</option>
          </select>
          <button
            onClick={handleExport}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition"
          >
            📥 {t("costs.export") || "导出报告"}
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">{t("costs.totalCost") || "总费用"}</p>
          <p className="text-2xl font-bold text-[var(--accent)]">
            ${stats.totalCost.toFixed(2)}
          </p>
          <p className="text-xs text-[var(--text-muted)]">USD</p>
        </div>

        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">{t("costs.totalTokens") || "总 Token"}</p>
          <p className="text-2xl font-bold">
            {(stats.totalTokens / 1000).toFixed(1)}K
          </p>
          <p className="text-xs text-[var(--text-muted)]">Input + Output</p>
        </div>

        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">{t("costs.avgCost") || "平均单价"}</p>
          <p className="text-2xl font-bold">
            ${stats.avgCostPer1k.toFixed(3)}
          </p>
          <p className="text-xs text-[var(--text-muted)]">/ 1K tokens</p>
        </div>

        <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)]">
          <p className="text-sm text-[var(--text-muted)] mb-1">{t("costs.mostExpensive") || "最贵模型"}</p>
          <p className="text-lg font-bold truncate">
            {stats.mostExpensive?.modelId || "-"}
          </p>
          <p className="text-xs text-[var(--accent)]">
            ${stats.mostExpensive?.totalCost.toFixed(2) || "0"}
          </p>
        </div>
      </div>

      {/* 模型费用明细 */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
        <div className="p-4 border-b border-[var(--border)]">
          <h2 className="font-semibold">📊 {t("costs.byModel") || "按模型统计"}</h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {modelCosts.map((item) => {
            const pricing = getModelPricing(item.modelId);
            const percentage = stats.totalCost > 0 ? (item.totalCost / stats.totalCost) * 100 : 0;
            
            return (
              <div key={item.modelId} className="p-4 hover:bg-[var(--bg)] transition">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{item.modelId}</span>
                    <span className="text-xs text-[var(--text-muted)]">
                      ${pricing.input}/${pricing.output} per 1M
                    </span>
                  </div>
                  <span className="font-bold text-[var(--accent)]">${item.totalCost.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
                  <span>{(item.inputTokens / 1000).toFixed(1)}K in</span>
                  <span>{(item.outputTokens / 1000).toFixed(1)}K out</span>
                  <div className="flex-1 h-2 bg-[var(--border)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--accent)] rounded-full transition-all"
                      style={{ width: `${Math.max(percentage, 2)}%` }}
                    />
                  </div>
                  <span className="w-12 text-right">{percentage.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
          {modelCosts.length === 0 && (
            <div className="p-8 text-center text-[var(--text-muted)]">
              {t("common.noData") || "暂无数据"}
            </div>
          )}
        </div>
      </div>

      {/* 节省建议 */}
      <div className="mt-6 p-4 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          💡 {t("costs.savingsTip") || "节省建议"}
        </h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          {t("costs.savingsDesc") || 
            "检测到您正在使用高成本模型。建议评估是否可以将部分任务切换到更具性价比的模型，如 Kimi K2.5 或 Claude 3 Haiku，可节省约 60-80% 的费用。"}
        </p>
      </div>
    </div>
  );
}
