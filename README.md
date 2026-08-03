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
│   │   └── Prompt/constraints.yml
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

每个组件是一个 yml 文件，放在 `src/mock/templates/<分类>/<key>.yml`。新增组件 = 放一份新文件 -> 重启 dev server。yml 在构建时通过 `import.meta.glob` 直接 inline 进 bundle，**无需后端、无需 fetch**。

### 顶层 schema

| 字段          | 类型    | 必填 | 说明                                                |
| ------------- | ------- | ---- | --------------------------------------------------- |
| `key`         | string  | 是   | 唯一 id，建议与文件名一致；用于左栏搜索与激活态标识 |
| `title`       | string  | 是   | 卡片 / 弹窗标题                                     |
| `category`    | string  | 否   | 分类（左栏筛选用）；省略时取所在目录名              |
| `description` | string  | 否   | 弹窗标题下的简短描述                                |
| `fields`      | Field[] | 否   | 表单字段，可为空                                    |
| `output`      | string  | 否   | 输出模板（Mustache 子集），缺省为空串               |

> 校验规则（见 [loader.ts](src/api/loader.ts)）：`key` / `title` 缺失的组件会被跳过并告警；`fields` 中 `key` / `label` / `type` 非字符串或 `type` 不在枚举内的条目会被静默过滤。

### fields 字段

通用属性：

| 属性          | 类型               | 必填 | 说明                                                                       |
| ------------- | ------------------ | ---- | -------------------------------------------------------------------------- |
| `key`         | string             | 是   | 字段标识；**只能含字母 / 数字 / 下划线**（`\w+`），模板中以 `{{key}}` 引用 |
| `label`       | string             | 是   | 表单里的字段名                                                             |
| `type`        | string             | 是   | `input` \| `textarea` \| `radio` \| `checkbox` \| `date`                   |
| `required`    | boolean            | 否   | 是否必填，默认 `false`；必填为空时阻止提交                                 |
| `description` | string             | 否   | 字段下方的辅助说明                                                         |
| `default`     | string \| string[] | 否   | 初始值；`checkbox` 用 `string[]`，其余用 `string`                          |
| `placeholder` | string             | 否   | 占位提示，仅 `input` / `textarea`                                          |
| `rows`        | number             | 否   | 文本域行数，仅 `textarea`                                                  |
| `options`     | `{value,label}[]`  | 否   | 可选项，仅 `radio` / `checkbox`                                            |
| `separator`   | string             | 否   | 多值拼接符，仅 `checkbox`，默认 `、`                                       |

各 `type` 的专属属性与渲染值：

| type       | 专属属性               | `default` 形态      | `{{key}}` 渲染为                    |
| ---------- | ---------------------- | ------------------- | ----------------------------------- |
| `input`    | `placeholder`          | 字符串              | 原值（去除首尾空白）                |
| `textarea` | `placeholder`、`rows`  | 字符串              | 原值（去除首尾空白）                |
| `radio`    | `options`              | 单个 `option.value` | 所选项的 **label**                  |
| `checkbox` | `options`、`separator` | `option.value` 数组 | 所选项的 label，用 `separator` 拼接 |
| `date`     | -                      | `YYYY-MM-DD` 字符串 | 原始字符串                          |

要点：`radio` / `checkbox` 在模板里输出的是人类可读的 **label** 而非 `value`；`checkbox` 多选用 `separator`（默认顿号 `、`）拼接成单个字符串。

### 输出模板

渲染器（[render.ts](src/api/render.ts)）只支持两种语法，key 必须匹配 `\w+`（字母 / 数字 / 下划线）：

| 语法                    | 行为                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| `{{key}}`               | 替换为字段的渲染值（见上表）；key 未定义或值为空时替换为空串                                  |
| `{{#key}}` … `{{/key}}` | 条件块：仅当 `key` 的**渲染值非空**时保留块体（含其中的 `{{key}}`），否则整块连同标记一起删除 |

条件块的典型用法是「有值才输出整段标题 + 内容」，避免出现空标题：

```yaml
{{#api_info}}
### API 信息

{{api_info}}
{{/api_info}}
```

注意判空依据是**渲染值**：`radio` 未选、`checkbox` 一项未选都会得到空串，整块会被删除。块体内通常需要再写一次 `{{key}}` 来真正输出值。

不支持的能力：嵌套块、反转块 `{{^key}}`、列表迭代、partial。需要复杂逻辑时拆成多个字段。

空白归一化（渲染后自动处理）：

- 3 个及以上连续空行折叠为 2 行（条件块被删后不会留大段空隙）
- 去除整段首尾空白
- 保证结尾有且仅有一个换行

### 完整示例

```yaml
key: bug_diagnosis
category: Bug
title: Bug 排查
description: 填写以下信息，生成结构化调试提示词。

fields:
  - key: severity # radio：输出 label
    label: 严重程度
    type: radio
    required: true
    default: major
    options:
      - { value: critical, label: 致命 }
      - { value: major, label: 严重 }
      - { value: minor, label: 一般 }

  - key: modules # checkbox：多个 label 用 separator 拼接
    label: 涉及模块
    type: checkbox
    separator: '、'
    options:
      - { value: api, label: API 层 }
      - { value: db, label: 数据库 }

  - key: bug_description # textarea：必填
    label: Bug 描述
    type: textarea
    required: true
    rows: 4

  - key: api_info # textarea：可留空，配合条件块按需输出
    label: API 信息
    type: textarea

output: |
  ## Bug 报告

  - **严重程度**：{{severity}}
  {{#modules}}- **涉及模块**：{{modules}}{{/modules}}

  ### Bug 描述

  {{bug_description}}

  {{#api_info}}
  ### API 信息

  {{api_info}}
  {{/api_info}}
```
