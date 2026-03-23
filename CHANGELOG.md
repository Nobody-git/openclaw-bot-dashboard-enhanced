# 🚀 OpenClaw Bot Dashboard - 更新日志

## v1.1.0 - Phase 1 进化 (2026-03-23)

### ✨ 新增功能

#### 1. 🔄 SWR 数据缓存
- **文件**: `lib/swr-hooks.ts`
- **功能**: 
  - 30秒自动刷新数据
  - 切回页面自动刷新
  - 数据去重（2秒内重复请求合并）
  - 错误自动重试（最多3次）
- **API Hooks**:
  - `useAgents()` - 10秒刷新
  - `useModels()` - 30秒刷新
  - `useSkills()` - 30秒刷新
  - `useGatewayHealth()` - 5秒刷新
  - `useStats(agentId)` - 按需加载
  - `useSessions(agentId)` - 按需加载

#### 2. 💀 骨架屏加载
- **文件**: `app/components/skeletons.tsx`
- **组件**:
  - `AgentCardSkeleton` - Bot 卡片骨架屏
  - `StatCardSkeleton` - 统计卡片骨架屏
  - `ModelListSkeleton` - 模型列表骨架屏
  - `SkillCardSkeleton` - 技能卡片骨架屏
  - `TableSkeleton` - 表格骨架屏
- **效果**: Shimmer 动画，提升加载体验

#### 3. 🍞 Toast 提示
- **文件**: `lib/toast.tsx`
- **功能**:
  - 成功/错误/信息/警告提示
  - API 错误自动映射
  - 加载状态提示
  - 操作反馈提示
- **用法**:
  ```typescript
  import { notify } from "@/lib/toast";
  notify.success("操作成功");
  notify.error("操作失败", error.message);
  notify.apiError(500, "服务器错误");
  ```

#### 4. 🛠️ ESLint + Prettier
- **配置**: `.eslintrc.json`, `.prettierrc`
- **规则**:
  - TypeScript 推荐规则
  - React Hooks 规则
  - 未使用变量警告
  - Console 限制（只允许 error/warn）
- **脚本**:
  ```bash
  npm run lint      # 代码检查
  npm run format    # 代码格式化
  npm run type-check # 类型检查
  npm run check-all # 全部检查
  ```

### 📁 修改文件

| 文件 | 变更 |
|------|------|
| `app/providers.tsx` | 添加 SWRConfig 和 Toaster |
| `app/layout.tsx` | 添加 Shimmer 样式 |
| `package.json` | 添加脚本和依赖 |

### 📁 新增文件

```
lib/
  ├── swr-hooks.ts      # SWR 配置和 Hooks
  └── toast.tsx         # Toast 提示组件

app/components/
  └── skeletons.tsx     # 骨架屏组件

.eslintrc.json          # ESLint 配置
.prettierrc            # Prettier 配置
CHANGELOG.md           # 本文件
```

### 🎯 性能提升

| 指标 | 改进前 | 改进后 |
|------|--------|--------|
| 数据刷新 | 手动 | 自动30秒 |
| 切回刷新 | 无 | 有 |
| 加载体验 | 白屏 | 骨架屏 |
| 操作反馈 | alert | Toast |
| 代码质量 | 无规范 | ESLint |

### 📝 使用示例

```typescript
// 使用 SWR 获取数据
import { useAgents, refreshData } from "@/lib/swr-hooks";

function AgentList() {
  const { data, error, isLoading } = useAgents();
  
  if (isLoading) return <AgentCardSkeleton />;
  if (error) return <div>加载失败</div>;
  
  return <div>{data.map(...)}</div>;
}

// 手动刷新
refreshData();           // 刷新所有
refreshData("/api/agents"); // 刷新指定
```

```typescript
// 使用 Toast
import { notify } from "@/lib/toast";

async function handleAction() {
  const loadingId = notify.loading("处理中...");
  try {
    await api.doSomething();
    notify.dismiss(loadingId);
    notify.success("操作成功");
  } catch (error) {
    notify.dismiss(loadingId);
    notify.error("操作失败", error.message);
  }
}
```

### 🔮 下一步计划 (Phase 2)

- [ ] 成本分析模块
- [ ] 实时日志流
- [ ] 模型性能对比
- [ ] 快捷键支持
- [ ] 批量操作

---

## v1.2.0 - Phase 2 进化 (2026-03-23)

### ✨ 新增功能

#### 1. 💰 成本分析模块
- **文件**: `app/costs/page.tsx`
- **功能**:
  - Token 消耗统计（Input/Output）
  - 按模型分组费用统计
  - 时间范围切换（今日/本周/本月）
  - 费用进度条可视化
  - 数据导出（JSON）
- **统计指标**:
  - 总费用（USD）
  - 总 Token 数
  - 平均单价（/1K tokens）
  - 最贵模型识别
- **节省建议**: 自动提示高成本模型替代方案

#### 2. 📜 实时日志流
- **文件**: `app/logs/page.tsx`
- **功能**:
  - 模拟实时日志生成（1秒间隔）
  - 日志级别过滤（INFO/WARN/ERROR/SUCCESS）
  - 关键词搜索
  - 自动滚动/手动滚动切换
  - 日志导出（JSON）
  - 最大保留 500 条
- **日志来源**: Gateway, Agent, SessionManager, ModelRouter, SkillLoader, CronScheduler

#### 3. ⚖️ 模型性能对比
- **文件**: `app/compare/page.tsx`
- **功能**:
  - 并排对比两个模型
  - 5 项核心指标对比:
    - 上下文窗口
    - 最大输出
    - 平均响应时间
    - 成功率
    - 每1K Token费用
  - 自动评分（领先项统计）
  - 获胜方高亮显示
  - 智能选择建议

#### 4. ⌨️ 全局快捷键
- **文件**: `lib/shortcuts.ts`, `app/keyboard-shortcuts.tsx`
- **快捷键列表**:
  | 按键 | 功能 |
  |------|------|
  | `R` | 刷新页面 |
  | `H` | 返回首页 |
  | `M` | 打开模型列表 |
  | `S` | 打开技能管理 |
  | `L` | 打开日志 |
  | `C` | 打开成本分析 |
  | `P` | 打开像素办公室 |
  | `Shift+?` | 显示快捷键帮助 |
  | `Escape` | 关闭弹窗/返回 |

### 📁 新增文件

```
app/
├── costs/page.tsx           # 成本分析
├── logs/page.tsx            # 实时日志
├── compare/page.tsx         # 模型对比
└── keyboard-shortcuts.tsx   # 快捷键启用

lib/
└── shortcuts.ts             # 快捷键 Hook
```

### 🎯 新增路由

| 路径 | 功能 |
|------|------|
| `/costs` | 成本分析 |
| `/logs` | 实时日志 |
| `/compare` | 模型对比 |

### 📊 完整功能清单

| 功能 | 状态 | 版本 |
|------|------|------|
| Bot 总览 | ✅ | v1.0 |
| 模型列表 | ✅ | v1.0 |
| 会话管理 | ✅ | v1.0 |
| 统计图表 | ✅ | v1.0 |
| 技能管理 | ✅ | v1.0 |
| 告警中心 | ✅ | v1.0 |
| 像素办公室 | ✅ | v1.0 |
| SWR 缓存 | ✅ | v1.1 |
| 骨架屏 | ✅ | v1.1 |
| Toast 提示 | ✅ | v1.1 |
| ESLint/Prettier | ✅ | v1.1 |
| **成本分析** | ✅ | **v1.2** |
| **实时日志** | ✅ | **v1.2** |
| **模型对比** | ✅ | **v1.2** |
| **快捷键** | ✅ | **v1.2** |

### 🔮 下一步计划 (Phase 3)

- [ ] 批量操作（批量测试、批量导出）
- [ ] 数据可视化增强（更多图表类型）
- [ ] 性能优化（虚拟滚动、代码分割）
- [ ] 移动端适配优化

---

**记录点**:
- `openclaw-bot-review-backup-v1.0` - 原始版本
- `openclaw-bot-review-backup-v1.1-phase1` - Phase 1 完成

**当前版本**: `v1.2.0` (Phase 2 进化)
