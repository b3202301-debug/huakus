# 華KUS — 文化大學校園專注夥伴

專為中國文化大學華岡人打造的遊戲化專注計時、校園跑圖、匿名電波與陽明山神獸養成應用。

---

## 技術棧

- **前端框架**：React 19 + TypeScript
- **建置工具**：Vite 8（`@vitejs/plugin-react`）
- **樣式方案**：Tailwind CSS v4（`@tailwindcss/vite`）
- **動畫與圖示**：`motion`、`lucide-react`
- **其他套件**：`@google/genai`、`express`、`dotenv`
- **自動化部署**：GitHub Actions → GitHub Pages

---

## 環境需求

- Node.js **22+**（與 GitHub Actions 部署環境一致）
- npm（隨 Node.js 一併安裝）

---

## 快速開始

### 1. 安裝相依套件

```bash
npm install
```

> 安裝完成後建議將產生的 `package-lock.json` 一併提交到 Git，確保本機與 GitHub Actions 使用一致的套件版本。

### 2. 設定環境變數（選用）

複製 `.env.example` 為 `.env`，並填入你自己的設定值（請勿將 `.env` 提交至 Git）：

```bash
# Windows PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

`.env.example` 包含以下欄位：
- `GEMINI_API_KEY`：Gemini AI API 金鑰
- `APP_URL`：應用程式對外網址

### 3. 啟動本地開發伺服器

```bash
npm run dev
```

啟動後預設監聽 `0.0.0.0:3000`，可在瀏覽器開啟 <http://localhost:3000/-kus/> 檢視（因 `vite.config.ts` 設定了 `base: '/-kus/'`）。

---

## `package.json` 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（port `3000`，支援區域網路存取） |
| `npm run build` | 建置正式版靜態檔案至 `dist/` |
| `npm run preview` | 本地預覽 `dist/` 建置結果 |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run clean` | 跨平台清除 `dist/` 與 `server.js`（支援 Windows / macOS / Linux） |

---

## `.gitignore` 忽略規則說明

為了避免將不必要的資料夾、暫存檔與隱私資訊推送到 GitHub，`.gitignore` 已依四大核心類別與開發工具檔案完成分類：

| 類別 | 忽略項目範例 | 說明 |
| --- | --- | --- |
| **專案依賴套件** | `node_modules/`、`.pnp*` | 體積龐大，可透過 `npm install` 重新還原 |
| **自動生成建置檔** | `dist/`、`dist-ssr/`、`build/`、`coverage/`、`*.tsbuildinfo` | 由建置或測試流程自動產生，不應進版控 |
| **日誌類型檔案** | `logs/`、`*.log`、`npm-debug.log*`、`yarn-*.log*`、`pnpm-debug.log*` | 執行錯誤與除錯紀錄，僅留本機查閱 |
| **隱私與環境變數** | `.env`、`.env.*`、`.env.local`、`*.pem`、`*.key`、`*.crt`、`*.p12` | 資料庫帳密、API Key、憑證等機密資訊（保留 `!.env.example` 範本） |
| **暫存、快取與 IDE** | `.cache/`、`.vite/`、`tmp/`、`temp/`、`.DS_Store`、`Thumbs.db`、`.vscode/*`、`.idea/` | 本機快取、作業系統與編輯器設定檔（保留 `!.vscode/extensions.json`） |

> **安全提醒**：若曾經不小心將 `.env` 或金鑰檔提交到 Git，除了加入 `.gitignore`，還必須使用 `git rm --cached .env` 移除追蹤，並**立即撤銷／更換已外洩的金鑰**。

---

## GitHub Actions 自動部署（GitHub Pages）

工作流程設定檔位於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)。

### 觸發條件
- 推送（`push`）至 `main` 分支時自動觸發
- 支援在 GitHub 頁面的 **Actions → Deploy to GitHub Pages → Run workflow** 手動觸發（`workflow_dispatch`）

### 流程說明
1. **`build` job**：
   - 檢出程式碼（`actions/checkout@v4`）
   - 安裝 Node.js 22（`actions/setup-node@v4`）
   - 安裝相依套件（若存在 `package-lock.json` 自動使用 `npm ci`，否則使用 `npm install`）
   - 執行 `npm run build` 產生 `dist/`
   - 設定 GitHub Pages 並上傳 `./dist` artifact（`actions/configure-pages@v5`、`actions/upload-pages-artifact@v3`）
2. **`deploy` job**：
   - 將建置完成的靜態檔案部署至 `github-pages` 環境（`actions/deploy-pages@v4`）

### 首次部署前設定
1. 前往 GitHub Repository 的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
3. 確認 `vite.config.ts` 中的 `base` 路徑與 repository 名稱一致（目前為 `base: '/-kus/'`）。若未來更改 repo 名稱，請同步更新此設定。
4. 推送至 `main` 分支即可自動完成建置與上線。

---

## 本次設定與操作紀錄

1. **`.gitignore` 優化**：
   - 補齊 `logs/` 目錄、各套件管理器 debug log、快取與暫存檔、作業系統與編輯器設定檔。
   - 補強 `.env` / `.env.*` / 憑證金鑰忽略規則，同時保留 `!.env.example` 範本。
   - 加入繁體中文分段註解，方便團隊後續維護。
2. **`package.json` 整理**：
   - 補上專案 `description` 欄位。
   - 將原本僅適用 Unix 的 `clean` 指令（`rm -rf dist server.js`）改寫為 Node.js 跨平台版本，確保 Windows PowerShell 也能正常執行。
   - 保留既有依賴套件版本（React 19、Vite 8、Tailwind CSS v4 等）。
3. **`.github/workflows/deploy.yml` 調整**：
   - 拆分為 `build` 與 `deploy` 兩個獨立 job，並加上 `timeout-minutes` 避免任務卡住。
   - 依據是否存在 `package-lock.json` 自動切換 `npm ci` / `npm install`，兼顧首次無 lockfile 與後續穩定建置。
4. **`README.md` 建立**：
   - 完整記錄環境需求、安裝啟動指令、`.gitignore` 規則與 GitHub Pages 自動部署步驟。

### 待本機驗證項目
- [ ] 執行 `npm install` 安裝相依套件並產生 `package-lock.json`
- [ ] 執行 `npm run dev` 確認本地開發伺服器可正常開啟
- [ ] 執行 `npm run lint` 與 `npm run build` 確認型別檢查與正式版建置通過
- [ ] 推送至 `main` 驗證 GitHub Actions 自動部署成功
