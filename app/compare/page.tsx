"use client";

// 模型性能对比模块 - 并排对比不同模型
import { useState, useMemo } from "react";
import { useI18n } from "@/lib/i18n";
import { useModels } from "@/lib/swr-hooks";
import { notify } from "@/lib/toast";

interface ModelMetric {
  name: string;
  value1: number;
  value2: number;
  unit: string;
  higherIsBetter: boolean;
}

// 模拟模型数据
const MOCK_MODEL_DATA: Record<string, {
  contextWindow: number;
  maxOutput: number;
  avgResponseTime: number;
  successRate: number;
  costPer1k: number;
  reasoning: boolean;
}> = {
  "kimi-k2.5": {
    contextWindow: 256000,
    maxOutput: 8192,
    avgResponseTime: 1200,
    successRate: 99.2,
    costPer1k: 0.002,
    reasoning: true,
  },
  "gpt-4": {
    contextWindow: 128000,
    maxOutput: 4096,
    avgResponseTime: 2100,
    successRate: 98.8,
    costPer1k: 0.03,
    reasoning: false,
  },
  "claude-3-opus": {
    contextWindow: 200000,
    maxOutput: 4096,
    avgResponseTime: 1800,
    successRate: 99.1,
    costPer1k: 0.015,
    reasoning: true,
  },
  "claude-3-sonnet": {
    contextWindow: 200000,
    maxOutput: 4096,
    avgResponseTime: 1400,
    successRate: 98.9,
    costPer1k: 0.003,
    reasoning: true,
  },
  "gpt-3.5-turbo": {
    contextWindow: 16384,
    maxOutput: 4096,
    avgResponseTime: 800,
    successRate: 99.5,
    costPer1k: 0.0005,
    reasoning: false,
  },
};

function getModelData(modelId: string) {
  return MOCK_MODEL_DATA[modelId] || {
    contextWindow: 128000,
    maxOutput: 4096,
    avgResponseTime: 1500,
    successRate: 98,
    costPer1k: 0.01,
    reasoning: false,
  };
}

export default function ComparePage() {
  const { t } = useI18n();
  const { data: models, isLoading } = useModels();
  const [model1, setModel1] = useState("kimi-k2.5");
  const [model2, setModel2] = useState("gpt-4");

  const availableModels = useMemo(() => {
    if (!models) return Object.keys(MOCK_MODEL_DATA);
    return models.map((m: any) => m.id || m.model);
  }, [models]);

  const data1 = getModelData(model1);
  const data2 = getModelData(model2);

  const metrics: ModelMetric[] = [
    {
      name: t("compare.contextWindow") || "上下文窗口",
      value1: data1.contextWindow,
      value2: data2.contextWindow,
      unit: "tokens",
      higherIsBetter: true,
    },
    {
      name: t("compare.maxOutput") || "最大输出",
      value1: data1.maxOutput,
      value2: data2.maxOutput,
      unit: "tokens",
      higherIsBetter: true,
    },
    {
      name: t("compare.avgResponse") || "平均响应时间",
      value1: data1.avgResponseTime,
      value2: data2.avgResponseTime,
      unit: "ms",
      higherIsBetter: false,
    },
    {
      name: t("compare.successRate") || "成功率",
      value1: data1.successRate,
      value2: data2.successRate,
      unit: "%",
      higherIsBetter: true,
    },
    {
      name: t("compare.costPer1k") || "每1K Token费用",
      value1: data1.costPer1k,
      value2: data2.costPer1k,
      unit: "USD",
      higherIsBetter: false,
    },
  ];

  // 计算雷达图数据
  const radarData = useMemo(() => {
    const normalize = (value: number, max: number) => Math.min((value / max) * 100, 100);
    return [
      { name: "Context", value1: normalize(data1.contextWindow, 300000), value2: normalize(data2.contextWindow, 300000) },
      { name: "Output", value1: normalize(data1.maxOutput, 10000), value2: normalize(data2.maxOutput, 10000) },
      { name: "Speed", value1: normalize(3000 - data1.avgResponseTime, 3000), value2: normalize(3000 - data2.avgResponseTime, 3000) },
      { name: "Reliability", value1: data1.successRate, value2: data2.successRate },
      { name: "Cost", value1: normalize(0.05 - data1.costPer1k, 0.05) * 100, value2: normalize(0.05 - data2.costPer1k, 0.05) * 100 },
    ];
  }, [data1, data2]);

  const getWinner = (metric: ModelMetric) => {
    if (metric.higherIsBetter) {
      return metric.value1 > metric.value2 ? 1 : metric.value2 > metric.value1 ? 2 : 0;
    }
    return metric.value1 < metric.value2 ? 1 : metric.value2 < metric.value1 ? 2 : 0;
  };

  const score1 = metrics.filter((m) => getWinner(m) === 1).length;
  const score2 = metrics.filter((m) => getWinner(m) === 2).length;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">⚖️ {t("compare.title") || "模型对比"}</h1>

      {/* 模型选择 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-4 rounded-xl border-2 border-[var(--accent)] bg-[var(--accent)]/5">
          <label className="block text-sm text-[var(--text-muted)] mb-2">{t("compare.model1") || "模型 A"}</label>
          <select
            value={model1}
            onChange={(e) => setModel1(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)]"
          >
            {availableModels.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <div className="mt-3 flex items-center gap-2">
            {data1.reasoning && (
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-xs">
                🧠 {t("models.reasoning") || "支持推理"}
              </span>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl border-2 border-[var(--accent2)] bg-[var(--accent2)]/5">
          <label className="block text-sm text-[var(--text-muted)] mb-2">{t("compare.model2") || "模型 B"}</label>
          <select
            value={model2}
            onChange={(e) => setModel2(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)]"
          >
            {availableModels.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <div className="mt-3 flex items-center gap-2">
            {data2.reasoning && (
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-xs">
                🧠 {t("models.reasoning") || "支持推理"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 比分 */}
      <div className="flex justify-center items-center gap-8 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-[var(--accent)]">{score1}</div>
          <div className="text-sm text-[var(--text-muted)]">{model1}</div>
        </div>
        <div className="text-2xl text-[var(--text-muted)]">VS</div>
        <div className="text-center">
          <div className="text-4xl font-bold text-[var(--accent2)]">{score2}</div>
          <div className="text-sm text-[var(--text-muted)]">{model2}</div>
        </div>
      </div>

      {/* 详细对比 */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden mb-6">
        <div className="p-4 border-b border-[var(--border)]">
          <h2 className="font-semibold">📊 {t("compare.metrics") || "性能指标"}</h2>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {metrics.map((metric) => {
            const winner = getWinner(metric);
            const diff = Math.abs(metric.value1 - metric.value2);
            const diffPercent = metric.value1 !== 0 
              ? ((diff / Math.max(metric.value1, metric.value2)) * 100).toFixed(1)
              : "0";
            
            return (
              <div key={metric.name} className="p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{metric.name}</span>
                  <span className="text-sm text-[var(--text-muted)]">
                    {winner === 1 && `🏆 ${model1} 领先 ${diffPercent}%`}
                    {winner === 2 && `🏆 ${model2} 领先 ${diffPercent}%`}
                    {winner === 0 && "🤝 持平"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-3 rounded-lg ${winner === 1 ? "bg-[var(--accent)]/10" : "bg-[var(--bg)]"}`}>
                    <div className="text-2xl font-bold">
                      {metric.value1.toLocaleString()}
                      <span className="text-sm font-normal text-[var(--text-muted)] ml-1">{metric.unit}</span>
                    </div>
                    <div className="text-xs text-[var(--accent)]">{model1}</div>
                  </div>
                  <div className={`p-3 rounded-lg ${winner === 2 ? "bg-[var(--accent2)]/10" : "bg-[var(--bg)]"}`}>
                    <div className="text-2xl font-bold">
                      {metric.value2.toLocaleString()}
                      <span className="text-sm font-normal text-[var(--text-muted)] ml-1">{metric.unit}</span>
                    </div>
                    <div className="text-xs text-[var(--accent2)]">{model2}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 推荐 */}
      <div className="p-4 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/5">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          💡 {t("compare.recommendation") || "选择建议"}
        </h3>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          {score1 > score2 && (
            <>
              <strong className="text-[var(--accent)]">{model1}</strong>
              {" "}{t("compare.betterChoice") || "在多数指标上表现更好。如果您追求性能和可靠性，这是更好的选择。"}
            </>
          )}
          {score2 > score1 && (
            <>
              <strong className="text-[var(--accent2)]">{model2}</strong>
              {" "}{t("compare.betterChoice") || "在多数指标上表现更好。如果您追求性能和可靠性，这是更好的选择。"}
            </>
          )}
          {score1 === score2 && t("compare.equal") || "两个模型各有优势，请根据具体使用场景选择。"}
        </p>
        <div className="mt-3 flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[var(--accent)]"></span>
            <span>{model1}: {score1} 项领先</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[var(--accent2)]"></span>
            <span>{model2}: {score2} 项领先</span>
          </div>
        </div>
      </div>
    </div>
  );
}
