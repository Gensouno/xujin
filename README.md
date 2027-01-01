<img src="docs/images/xujin.png" width="84" align="right" alt="序进XUJIN 图标">

# 序进XUJIN

把课程目录变成每天能勾掉的任务。打开「今日」就能看到下一项学什么、还需要多久。一天没学完，可以先看顺延会影响哪些安排，再决定怎么改。

| macOS · Apple 芯片（M 系列） | Windows · x64 |
| :--- | :--- |
| [下载 macOS 预览版（DMG）](https://github.com/Gensouno/xujin/releases/download/v0.10.0-alpha.16/XUJIN-macOS-arm64.dmg) | [下载 Windows 测试版（EXE）](https://github.com/Gensouno/xujin/releases/download/v0.10.0-alpha.16/XUJIN-Windows-x64-test.exe) |

[v0.10.0-alpha.16 发布说明](https://github.com/Gensouno/xujin/releases/tag/v0.10.0-alpha.16) · [用 AI 整理清单](#用-ai-整理清单) · [从源码运行](#从源码运行)

![序进XUJIN 的 macOS 今日页，左上角保留红黄绿窗口按钮，正文展示当日负载、待完成和已完成任务](docs/images/xujin-macos-today-window.webp)

<details>
<summary>展开月历，查看每天安排了哪些任务、还剩多少时间</summary>

![序进XUJIN 的 macOS 月历，左上角保留红黄绿窗口按钮，日期格展示每日任务和负载条](docs/images/xujin-macos-calendar-window.webp)

</details>

*两张截图均来自 macOS 预览版 v0.10.0-alpha.16，使用示例计划。*

## 安装与升级

### macOS 预览版

在搭载 Apple 芯片、运行 macOS 13 及以上版本的 Mac 上，打开 DMG，将「序进XUJIN」拖入「应用程序」。预览版未经 Apple 开发者签名和公证，系统可能拦截首次启动。

- **升级旧版**：先导出 JSON 备份，再按 `⌘Q` 完全退出。点红色按钮只会隐藏窗口。
- **从浏览器迁移**：先从原版导出备份，再到独立版预览导入内容。确认覆盖前，请核对计划和学习记录。详见[迁移与回退](MIGRATION.md)。

### Windows 测试版（x64）

下载后运行 `XUJIN-Windows-x64-test.exe`。安装包未经代码签名，Windows 可能提示发布者未知。

[自动化测试](https://github.com/Gensouno/xujin/actions/runs/53096590404)已验证静默安装、启动和「今日」「月历」「任务」导航显示。学习记录的保存和重启恢复尚未验证，建议先用示例计划试用。[查看 Windows 测试版源码](https://github.com/Gensouno/xujin/tree/db760fb8682b30562109221cff5edc156d994021)

## 从一章课开始

假设你要复习概率论的「条件概率」。在「录入」里，把想达到的结果、章节和今天要做的事分开：

| 类型 | 示例 | 用途 |
| --- | --- | --- |
| 目标 | 本月底前完成概率论第一轮复习 | 设定要达到的结果和期限 |
| 任务组 | 第二章 · 条件概率 | 归拢同一章的课程与练习，可以先建空组 |
| 任务 | 看第 3 节网课（45 分钟） | 单独排期、计时、打卡 |
| 任务 | 独立完成第 1–8 题（35 分钟） | 和听课分开记录，便于单独顺延 |

1. **录入**：粘贴清单或导入 CSV/XLSX，逐行核对类型和预计时长。独立任务可以不选任务组。
2. **排期**：在「月历」切换月视图或周视图，查看每天的负载。安排过满时，先预览调整结果，检查手动安排和锁定的任务，再确认。
3. **执行**：在「今日」开始计时。点任务标题或齿轮就能修改日期、时长和任务组。做完的任务会收进「已完成」。
4. **复盘**：如果今天只听完课，就只顺延练习。到「统计」切换学习时长和工作量完成率，点热力图中的日期查看明细。

## 用 AI 整理清单

能输出文本或表格的聊天 AI 都可以用。把课程目录、已学进度和考试范围发给它，附上这段要求：

> 只挑出没学过、又在本次考试范围内的内容。每节网课、每组要独立完成的练习各占一行，按「听课 → 独立做题 → 按需看讲解」安排，留出机动日。输出任务名称、所属任务组、科目、预计分钟、计划日期、目标名称和备注；课号、题号和参考链接放进备注。不确定的日期先留空。

把结果粘贴到「录入」，核对预览后再确认。复盘时，把本周实际用时和未完成清单交给 AI，让它只调整后续任务。

如果希望 Codex 等有本机文件访问权限的工具直接修改计划，请使用[本地表格模式与批量接口](docs/local-plan-api.md)。这个接口不适用于 macOS 独立版。工具可以先读取当前版本、预览变更，等你确认后再提交。

## 数据与备份

| 使用方式 | 数据保存在何处 |
| --- | --- |
| macOS 独立版 | 本机 WebKit 存储。通过「录入」导入的是清单副本，之后编辑原 CSV 不会同步。 |
| 浏览器游客模式 | 当前站点的 IndexedDB，与独立版分开保存。 |
| 本地表格模式 | 直接读写 CSV，包含任务、任务组、目标和学习记录。 |

**换设备或重装前，请导出 JSON 备份。** 同版本备份保留计划版本和执行历史。独立版支持预览并撤销本次覆盖。网页端如需云同步，须另行部署 Supabase；独立版预览未接入线上账号服务。

## 相比原项目有哪些变化

序进XUJIN 基于 [Study Planner](https://github.com/yhwlwl/study-planner) 独立维护，沿用原项目的容量和期限约束、手动排期保护和调整预览。

- **桌面体验**：通过 Tauri 2 和系统 WebKit 独立运行，无需启动浏览器或本地服务。支持中文菜单、固定毛玻璃顶栏和可拖动、完全收起的侧栏。
- **日常学习**：录入时可区分任务、任务组和目标；在今日和日历里直接编辑任务；按月查看学习热力图。
- **外观设置**：在「设置 → 外观」调整缩放、字号、字体和侧栏布局。默认缩放 90%，图标位于应用名和计划名上方。
- **数据协作**：用表格与不同 AI 交换计划，独立版支持在导入备份前检查覆盖范围。

## 从源码运行

使用 `main` 分支开发。要构建与 macOS 预览版对应的版本，请切换到 [v0.10.0-alpha.16](https://github.com/Gensouno/xujin/tree/v0.10.0-alpha.16)。

### 浏览器

在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的地址，用游客模式或「使用教程」试用，无需配置 Supabase。要预览生产构建，运行 `npm run build` 后再运行 `npm run preview`。

序进XUJIN 暂无在线演示。[原作者的在线版](https://study-planner.yhwlwl.xyz) 由上游维护，版本和数据独立。

### 构建 macOS 应用

需要 macOS、Node.js、Rust stable 和 Xcode Command Line Tools。在仓库根目录运行：

```sh
npm ci
npm run desktop:build
```

开发调试运行 `npm run desktop:dev`。构建完成后，在 `src-tauri/target/release/bundle/` 下的 `macos/` 和 `dmg/` 目录中获取应用和安装包。

[开发路线](ROADMAP.md) · [架构](ARCHITECTURE.md) · [测试记录](TESTING.md) · [变更日志](CHANGELOG.md) · [工程进度](docs/PROGRESS.md)

## 来源与许可

原项目：[Study Planner](https://github.com/yhwlwl/study-planner)，Copyright (c) 2026 yhwlwl。序进XUJIN 保留原作者版权声明，按 [AGPL-3.0-or-later](LICENSE) 分发。
