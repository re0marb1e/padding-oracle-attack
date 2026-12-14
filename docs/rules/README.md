# AI 修改规则

本目录收录 AI 修改本仓时应遵循的规则。

## 目录

- [内容改动分级](edit-policy.md)
- [文档写作规范](doc-writing.md)
- [代码规范](coding-standards.md)

## AI Agent 支持

| 工具 | 本仓入口 | 加载方式 | 备注 |
| --- | --- | --- | --- |
| Codex CLI / 桌面版 | [.codex/hooks.json](../../.codex/hooks.json) | 启动时加载改动分级，首次用 `apply_patch` 改 Markdown 时加载写作规范，首次改代码文件时加载代码规范 | 需信任项目 hooks |
| Claude Code CLI | [.claude/rules/](../../.claude/rules/) | 启动时加载改动分级，访问 Markdown 时加载写作规范，访问代码文件时加载代码规范 | — |
| Google Antigravity | [.agents/rules/](../../.agents/rules/) | 改动分级常驻，访问 Markdown 时加载写作规范，访问代码文件时加载代码规范 | — |
| Grok Build 桌面版（原 Cursor） | [.cursor/rules/](../../.cursor/rules/) | 改动前提示读取改动分级，匹配 Markdown 时提示读取写作规范，匹配代码文件时提示读取代码规范 | — |
| Grok Build 终端版 | [.grok/rules/README.md](../../.grok/rules/README.md) | 改动前读取改动分级，改 Markdown 前读取写作规范，改代码文件前读取代码规范 | — |
| Gemini CLI | — | 待接入 | — |
