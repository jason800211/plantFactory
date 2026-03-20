# 在 Cursor Terminal 使用 Claude Code + Figma MCP

本指南說明如何在 Cursor 終端機執行 `claude` 指令，並透過 Figma MCP 產生 UI 程式碼。

---

## 前置需求

1. **安裝 Claude Code Extension**
   - 在 Cursor 按 `Ctrl+Shift+X` 開啟 Extensions
   - 搜尋「Claude Code」並安裝
   - 或點擊 [Install for Cursor](cursor:extension/anthropic.claude-code)
   - 安裝後登入 Anthropic 帳號

2. **Figma 帳號**
   - 需有 Figma 帳號以進行 OAuth 授權

---

## 步驟 1：將 Figma MCP 加入 Claude Code

在 Cursor 終端機（`Ctrl+``）執行以下其中一種方式：

### 方式 A：安裝 Figma Plugin（推薦）

```bash
claude plugin install figma@claude-plugins-official
```

此方式會一併安裝 MCP 設定與常用 Agent Skills。

### 方式 B：手動加入 MCP

```bash
# 僅限當前專案
claude mcp add --transport http figma https://mcp.figma.com/mcp

# 或全域安裝（所有專案可用）
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

---

## 步驟 2：啟動 Claude Code 並完成授權

在終端機執行：

```bash
claude
```

進入互動模式後：

1. 輸入 `/mcp` 開啟 MCP 管理
2. 選擇 **figma** 伺服器
3. 點選 **Authenticate**（ Authenticate）
4. 在瀏覽器點選 **Allow Access** 完成 Figma OAuth
5. 回到終端機，應顯示：`Authentication successful. Connected to figma`
6. 再次輸入 `/mcp` 確認 figma 已連線

---

## 步驟 3：從 Figma 產生 UI 程式碼

### 取得 Figma 連結

1. 在 Figma 開啟設計檔
2. 選取要轉成程式碼的 Frame 或圖層
3. 右鍵 → **Copy link to selection**，或從網址列複製含 `node-id` 的連結

### 範例 Prompt

在 Claude Code 互動模式中輸入：

```
請使用 Figma MCP 取得這個設計的 context：
https://www.figma.com/design/xxxxx/...?node-id=123-456

並產生對應的 HTML + CSS 靜態網頁，輸出到 public/ 目錄
```

### 其他常用 Prompt 範例

| 需求 | Prompt 範例 |
|------|-------------|
| 指定框架 | `generate my Figma selection in Vue` |
| 純 HTML/CSS | `generate my Figma selection in plain HTML + CSS` |
| 使用專案元件 | `generate my Figma selection using components from public/` |
| 取得變數 | `get the variables used in my Figma selection` |

---

## 步驟 4：單次執行（非互動模式）

若不想進入互動模式，可用 `-p` 一次執行：

```bash
claude -p "請使用 Figma MCP 取得 https://www.figma.com/design/xxx?node-id=123 的設計，產生 HTML+CSS 到 public/"
```

或搭配專案 MCP 設定檔：

```bash
claude --mcp-config .cursor/mcp.json -p "取得 Figma 設計並產生程式碼"
```

> **注意**：Claude Code 的 MCP 與 Cursor 的 `.cursor/mcp.json` 是分開的。若用 `claude mcp add` 設定，Claude Code 會使用自己的 MCP 設定，不需額外 `--mcp-config`。

---

## 常用 Claude Code 指令

| 指令 | 說明 |
|------|------|
| `claude` | 啟動互動模式 |
| `claude "你的問題"` | 帶初始 prompt 啟動 |
| `claude -p "問題"` | 單次執行後結束 |
| `claude -c` | 繼續上次對話 |
| `claude mcp` | 管理 MCP 伺服器 |
| `claude auth status` | 檢查登入狀態 |

---

## 疑難排解

1. **找不到 `claude` 指令**
   - 確認已安裝 Claude Code Extension
   - 重啟 Cursor
   - 檢查 PATH 是否包含 Claude Code 的 CLI 路徑

2. **Figma 授權失敗**
   - 確認 Figma 帳號可正常登入
   - 重新執行 `/mcp` → figma → Authenticate

3. **Remote 模式需連結**
   - Figma MCP Remote 需提供 **Figma 連結**（含 node-id）
   - 無法像 Desktop 版用「目前選取」；必須貼上完整 URL

---

## 參考連結

- [Figma MCP 工具與 Prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/)
- [Claude Code CLI 參考](https://code.claude.com/docs/en/cli-reference)
- [Figma MCP 遠端安裝](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)
