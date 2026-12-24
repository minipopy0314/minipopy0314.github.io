# Travel Log 旅行日誌

請使用 Node.js 20 以上版本與 Yarn 1。本機開發使用 `yarn install --frozen-lockfile` 和 `npm run dev`。
執行 `npm run lint`、`npm run build` 後，可用 `npm run preview` 預覽正式版本。

## GitHub Pages

確認 GitHub 儲存庫的 Settings → Pages 使用 Deploy from a branch，來源為 gh-pages 分支的根目錄。
執行 `npm run deploy` 會建置、複製 .nojekyll，並將 dist 發布至 gh-pages。
第一次發布後若分支才建立，請再確認 Pages 來源。

網站使用相對資源路徑與 HashRouter，可部署在網域根目錄或專案子目錄。
旅程網址例如 `/#/japan/202611-japan`。

## 維護紀錄

- 在 src/pages/records 建立行程檔，例如 202611-japan.tsx，沿用現有資料格式與 default export。
- 在 src/pages/home/trips.json 加入摘要。url 的最後一段須與檔名相同，photo 對應 public 內的 WebP 檔名，省略副檔名。詳細頁會自動載入對應的行程檔。
- 未整理的旅程與未來計畫放在 src/pages/home/plans.json，沒有日期的項目歸為計畫中。
- 橫幅及縮圖為 AI 生成示意圖。請勿在公開儲存庫提交訂房號碼或私人資料。建置時會排除既有格式的 order_no 欄位，原始碼及 Git 歷史仍保留原值。

## Google My Maps

未設定 `mapId` 時，地圖會顯示行程選取的位置，預設地標為 `landmark`。

若要嵌入整趟旅程的地圖，可在 [Google My Maps](https://www.google.com/mymaps) 建立公開地圖，確認不含私人資料後，將嵌入網址中的 `mid` 值填入 `trips.json` 對應旅程的 `mapId` 欄位，再重新建置。

## 字型

網站自託管 [源泉圓體 TW](https://github.com/ButTaiwan/gensen-font) 的 WOFF2 子集，授權見 public/fonts/GenSen-OFL.txt。一般建置可直接使用已產生的字型。新增文字超出子集時會使用系統字型。若要更新子集，在已安裝 fonttools 和 brotli 的 Python 環境執行 `python3 scripts/subset-fonts.py /path/to/gensen-font/otf/TW`。
