# Prompt Forge

把"结构化表单"翻译成"Markdown 提示词片段"的纯前端工作台。基于 Vite + Vue 3 + TypeScript + UnoCSS，无后端，YAML 文件定义组件。

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle to dist/
npm run preview    # serve the production bundle locally
npm run test       # vitest (renderOutput, loader)
npm run lint
npm run typecheck
```

## 项目结构

```
prompt-forge/
├── src/
│   ├── api/                    契约层：yml → 类型化组件 + Mustache 渲染
│   │   ├── loader.ts           // import.meta.glob 加载并校验
│   │   ├── render.ts           // {{key}} + {{#key}}…{{/key}}
│   │   └── render.spec.ts      // 渲染器单测
│   ├── mock/templates/         数据源：每个组件一个独立 yml
│   │   ├── Bug/bug_diagnosis.yml
│   │   ├── Prompt/role_interface.yml
│   │   ├── Prompt/few_shot.yml
│   │   ├── Prompt/constraints.yml
│   │   └── Test/test_cases.yml
│   ├── styles/
│   │   ├── tokens.css          Apple HIG 风格 token，含亮/暗双主题
│   │   └── global.css          全局 reset + 滚动条 + reduce-motion
│   ├── components/
│   │   ├── base/               设计系统原子（Button/Modal/Input/...）
│   │   └── business/           业务组合（AppBrand/SearchInput/...）
│   ├── composables/            useTheme / useHotkeys / useCursorInsert
│   ├── layouts/                AppLayout + TheRail + TheBench
│   ├── stores/                 Pinia：component / editor / ui
│   ├── types/                  共享 TS 类型
│   └── views/                  WorkbenchView（单视图，无路由）
├── uno.config.ts               UnoCSS：颜色/字体/圆角全部映射到 CSS 变量
├── vite.config.ts              UnoCSS 插件 + 路径别名
└── vitest.config.ts            jsdom 环境的测试配置
```

## 设计系统

视觉语言是 Apple HIG 启发的扁平 + 玻璃拟态：低饱和灰色 / 雾白 / 雾蓝；玻璃面板用 `backdrop-filter: blur(24~40px)`；强调色（macOS 系统蓝 `#0A84FF`）只用在主按钮、必填星、当前选中态。

- **三档圆角**：`8 / 12 / 16 px` — 见 `--radius-sm/md/lg`
- **4-pt 间距**：`--space-1..8`
- **字体栈**：display / text / mono 三套，全部以 SF Pro / Noto SC 优先
- **主题**：`[data-theme="dark|light"]` 应用到 `<html>`，由 `useTheme()` 自动管理，默认跟随系统

要换个主色？编辑 `src/styles/tokens.css` 里的 `--accent`，整站立即同步。

## 数据契约

每个组件是一个 yml 文件，schema：

```yaml
key: bug_diagnosis # 唯一 id（建议同文件名）
category: Bug # 分类（左栏筛选用；可省略，省略时取所在目录名）
title: Bug 排查
description: 简短描述

fields:
  - key: severity # 字段标识，模板里用 {{severity}} 引用
    label: 严重程度
    type: radio # input | textarea | radio | checkbox | date
    required: true
    default: major
    description: 可选的字段说明
    placeholder: … # input / textarea 用
    rows: 4 # textarea 用
    options: # radio / checkbox 用
      - { value: critical, label: 致命 }
      - { value: major, label: 严重 }
    separator: '、' # checkbox 多值拼接，默认 "、"

# 输出模板（极简 Mustache 子集）
#   {{key}}            → 字段值（radio/checkbox 输出 label，date 输出原始字符串）
#   {{#key}}…{{/key}}  → 仅在 key 非空时输出整段，避免出现空标题
output: |
  ## Bug 报告

  - **严重程度**：{{severity}}

  ### 描述

  {{bug_description}}

  {{#api_info}}
  ### API

  {{api_info}}
  {{/api_info}}
```

新增组件 = 在 `src/mock/templates/<分类>/<key>.yml` 放一份新文件 → 重启 dev server。yml 在构建时通过 `import.meta.glob` 直接 inline 进 bundle，**无需后端、无需 fetch**。

## 切换到真实后端（如果将来需要）

当前**没有任何后端调用**，所有"数据"都来自构建期 inline 的 yml。如果将来想动态加载：

1. 把 `src/api/loader.ts` 里的 `import.meta.glob` 替换成 `fetch('/api/components')` + `js-yaml.load`
2. 加 `.env.development` / `.env.production` 里的 `VITE_API_BASE_URL`
3. 类型层（`src/types/index.ts`）和渲染器（`render.ts`）不需要改动

## 快捷键

- `⌘/Ctrl + K` — 聚焦组件搜索框
- `Esc` — 关闭弹窗
- `⌘/Ctrl + ↩` — 在弹窗中提交插入

## 已知简化

- 无草稿持久化（刷新即清空，按用户要求）
- 不支持 UI 内编辑/新增组件（手工维护 yml + 重启）
- 仅桌面布局
- `BaseDatePicker` 用原生 `<input type="date">`，外观依赖浏览器
