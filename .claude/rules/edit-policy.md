# 内容改动分级

AI 修改本仓内容时，按路径对上下面的档，并照该档执行。

## 档 1 — 不准改

禁止AI修改，必须由人手工修改。

- `.gitignore` 里 toptal 自动生成的部分。

## 档 2 — 要你明确同意

这轮对话里用户明确点名同意改这一条才能改；没点名就不动。

- `CLAUDE.md`
- `AGENTS.md`
- `CONTRIBUTING.md`
- `.claude/rules/**`
- `.claude/settings.json`
- `.gitignore` 的通用忽略部分。
- `.env`、`.env.*` 的格式和开头：横幅、公钥、`# .env.*`、环境名、注入命令、`dotenvx set`、`# [分组]`。

## 档 3 — 先想清楚

底座。改之前用一两句话说明：为什么非动底座、为什么不能只改业务。说不出来就停。

- `tools/**`
- `Dockerfile`
- `compose.yaml`
- `.github/workflows/**`
- `.env`、`.env.*` 的键值对，以及紧挨键的注释。

## 档 4 — 随便改

不在档 1/2/3 名单里的，都是档 4。
