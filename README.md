# 消防影音圖解教材庫：第一次 GitHub Pages 設定

這份是「教材總覽首頁＋第一份 TIC 教材」的上傳包。

## 上傳結構

請解壓縮，把本資料夾裡的 index.html、tic-guide 資料夾、.nojekyll、README.md 一起上傳至儲存庫根目錄。不要只上傳 ZIP，也不要把整個外層資料夾多包一層。

```text
fire-training/
├── index.html
├── tic-guide/
│   ├── index.html
│   └── assets/
├── .nojekyll
└── README.md
```

## 第一次建立儲存庫

1. 登入 https://github.com/ 。
2. 點右上角「＋」→ New repository。
3. Repository name 建議填 fire-training；如果已使用，可換名稱。
4. 選 Public，勾選 Add a README file，點 Create repository。
5. 開啟新儲存庫，在 Code 頁面點 Add file → Upload files。
6. 將解壓縮資料夾內的所有內容拖入上傳區，保留 tic-guide/assets 的資料夾層級。
7. 輸入提交說明，例如 Add TIC training materials，提交到目前的 main 分支。
8. 上傳完成後，應在最上層看到 index.html、tic-guide、README.md 及 .nojekyll。

## 啟用 Pages

1. 開啟儲存庫 Settings → 左側 Pages。
2. 在 Build and deployment 的 Source 選 Deploy from a branch。
3. Branch 選 main，資料夾選 /(root)，按 Save。
4. 等待部署完成；Pages 頁面會顯示實際發布網址。
5. 如果看不到 main 選項，先回 Code 確認已提交檔案。

## 兩個網址

以下只是格式範例，請用 Pages 實際顯示的網址：

- 教材總覽：https://你的帳號.github.io/fire-training/
- TIC 教材：https://你的帳號.github.io/fire-training/tic-guide/

Google Sites 要只顯示 TIC 教材時，使用結尾為 /tic-guide/ 的網站網址，放入「整頁嵌入」。
不要使用 github.com 儲存庫網址或原始碼檔案網址。

## 如果已經有儲存庫

若已存在專用的教材儲存庫，可直接上傳整套內容並設定 Pages；上傳前先確認根目錄的 index.html 沒有需要保留的其他首頁。
不要將本包首頁直接覆蓋其他用途的既有網站首頁。

## 以後新增教材

新增另一個教材資料夾（例如 video-02），將該教材的 index.html 與 assets 放入，再在總覽首頁新增教材連結。
同一個儲存庫可管理多份教材，不必每次重新啟用 Pages。

## 官方說明

- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository

資料來源、圖像署名及操作限制保留於 TIC 教材正文。


## 教材分頁

| 教材 | 網址路徑 |
| --- | --- |
| TIC 操作與評估指南 | `tic-guide/` |
| ATC 確保器操作與錯誤對照 | `atc-belay/` |
| 可釋放式 8 字環系統測試紀錄 | `releasable-figure8/` |
| 高山攀登收繩圈：方法比較與操作圖解 | `alpine-rope-coils/` |
| Flat Overhand／EDK 接繩結：打法與引用測試紀錄 | `flat-overhand-edk/` |
| NFPA 1700（2026）：中文重點導讀 | `nfpa1700-2026/` |
| NFPA 1700 第 9 章：策略考量細部整理 | `nfpa1700-2026/chapter9/` |
| NFPA 1700 第 10 章：火勢控制與滅火細部整理 | `nfpa1700-2026/chapter10/` |
| UL FSRI 射水戰術實驗：導讀 | `fsri-dhs2013/` |
| UL FSRI 射水戰術實驗 第 6 章：實驗分析 | `fsri-dhs2013/chapter6/` |
| UL FSRI 射水戰術實驗 第 7 章：戰術考量 | `fsri-dhs2013/chapter7/` |
| 吉坑隧道火災與草埔森永隧道對照 | `jikeng-caopu-tunnel/` |

各分頁可直接嵌入 Google Sites。ATC 與 8 字環頁面的原始文字、數據與來源註記保留；新增固定章節位置提示及圖片放大。


## 電動車火災研究教材

- 分頁路徑：`ev-fire/`。
- 依使用者提供的 Google 文件整理，保留 11 個主題、23 張圖解、7 組資料表及原報告頁碼。
- 已標明研究範圍、整理者在地化建議及待核對事項；圖片獨立存放於 `ev-fire/assets/`，未內嵌 base64。


## 單層住宅搜索救援戰術研究（第四部）

- 分頁路徑：`fsri-search-rescue/`。
- 依提供的中文文件整理，含 8 個主題、10 張圖解、12 組表格與 9 項核心發現。
- 分開呈現研究結果、在地化建議與原摘要待核對事項；開頭的 FER／FED 倍率用語已依原摘要後文釐清並加註。
- 圖片使用獨立 WebP 資產，保留原報告 PDF 頁次、目錄、閱讀位置與圖片放大。


## 吉坑隧道火災與草埔森永隧道對照

- 分頁路徑：`jikeng-caopu-tunnel/`；資料截至 2026 年 12 月 5 日。
- 收錄案例查證、實際救援節點、隧道規格對照及草埔森永應變研討，附 2 張 PNG 與可編輯 SVG。
- 保留 12 項來源、公開設計值與證據限制；事故事實、初步報導及假設部署分開標示。
- 沿用全站章節導覽、閱讀位置提示與圖片放大；示意圖不可代替現行救災部署圖。

- 補入「台東消防大補帖」108.12.26 ver1.45 結構資源原圖、13 處橫坑門號里程及條件化救災原則；原圖人力與車程屬歷史配置。


## Purcell Prusik：滑動、強度與墜落測試

- 路徑：`purcell-prusik/`。HowNOT2 原片 GI0l7L5Kuhk，8 個教材主題、10 段原片章節、24 張原片畫面。
- 依字幕與畫面整理；慢拉表依字卡及曲線核對，保留 6 mm #2 持續滑動字卡／口述差異。
- 動態條件分列，較重假人畫面為 160 lb／72 kg、8.02 kN；Dyneema 8.00 kN 伴隨破壞，不列為成功攔停。
- 圖片獨立 WebP 存放，未嵌入 base64 或影片音訊。

## 雙節梯低所救助：架設、下放與上拉

- 路徑：`double-ladder-low-point/`。原片 qjOGFZaMg8U（113 年救助師資複訓），9 個教材主題、17 張原片畫面、1 張自繪示意圖。
- 原片無字幕，依語音辨識聽寫並與畫面對照；繩結名稱、穩定繩夾角與梯腳拉緊方向已確認。
- 現場替代做法與講師說明的正常做法分列；未補列影片沒有提供的負載數值。

## 繩索技術人員的物理學：RopeLab 手冊重點整理

- 路徑：`roping-physics/`。來源為 Richard Delaney（RopeLab）2022 年 Physics for Roping Technicians，22 個主題、25 張自繪 SVG、38 組表格。
- 原書保留所有權利：本頁為中文濃縮重述，不含全文翻譯與原書圖片，並連結原書 PDF。
- 文中標原書頁碼（PDF 頁次＝原書頁碼＋4）；算例經重算，原書前後不一致處集中列於最後一章。
