> 下載、問題回報和社群討論已移至 [Effidots](https://github.com/hejibin20/Effidots)。此儲存庫仍為舊版應用程式提供更新。

<p align="center">
  <a href="../../">English</a> · <a href="../简体中文/">简体中文</a> · <strong>繁體中文</strong> · <a href="../日本語/">日本語</a> · <a href="../한국어/">한국어</a> · <a href="../Español/">Español</a> · <a href="../Français/">Français</a> · <a href="../Português/">Português (Brasil)</a>
</p>

<h1 align="center">Effidots</h1>
<p align="center"><sub>原名 Mirror</sub></p>
<p align="center">
  <strong>一款記錄螢幕使用情況、追蹤工作投入、約束上網行為、培養長期習慣的個人應用程式，幫助你在學習、準備考試、做研究時減少分心、增強自律。</strong><br>
  方格顏色代表當天的分數。用滑鼠右鍵點選方格，寫下今天的圖文日記，安排明天的任務。預約專注時，可選擇只計算在指定視窗內工作的時間。
</p>

<p align="center">
  <a href="https://github.com/hejibin20/Effidots/releases/latest"><img src="../../images/GitHub.svg" alt="下載 · GitHub" width="122"></a>&nbsp;&nbsp;<a href="https://gitee.com/hejibin20/look_at_me-releases/releases"><img src="../../images/Gitee.svg" alt="下載 · Gitee" width="122"></a><br>
  <sub>Windows x64 · Ubuntu 22.04+ amd64 · <a href="https://hejibin20.github.io/Effidots/zh-TW/">Effidots 官網</a> · <a href="https://github.com/hejibin20/Effidots/discussions">社群討論</a><br>免註冊 · 記錄保存在本機 · 三種記錄模式可選</sub>
</p>

<p align="center">
  <a href="../../images/zh-TW/annual-report.png"><img src="../../images/zh-TW/annual-report.png" width="500" alt="2025 年度工作報告，全年 272 天有得分，最長連續 62 天"></a><br>
  <sub>直接從 Effidots 匯出的年度工作報告範例。工時與分數的關係取決於個人計分設定。</sub>
</p>

<p align="center">
  <a href="#工作日曆">工作日曆</a> &nbsp;·&nbsp; <a href="#任務清單與心得筆記">任務與筆記</a> &nbsp;·&nbsp; <a href="#專注預約">專注預約</a> &nbsp;·&nbsp; <a href="#effidots-timeline-管理介面與影片回放">管理介面與回放</a> &nbsp;·&nbsp; <a href="#安裝與隱私">安裝</a> &nbsp;·&nbsp; <a href="#開發初衷">開發初衷</a> &nbsp;·&nbsp; <a href="#適合以下使用者">適用對象</a> &nbsp;·&nbsp; <a href="#聯絡與回饋">聯絡與回饋</a>
</p>

## 工作日曆

Effidots 用類似 GitHub 貢獻圖的彩色方格記錄每天的工作投入。分數越高，方格的顏色就從橙黃轉為綠色、藍色。你可以依計畫完成情況手動計分，也可以讓 Effidots 根據視窗標題¹ 統計工時、自動計分。兩種方式可以並用。

自動計分時，達到每日理想工作時間得 1 分，每天最高 1.5 分。可以為每小時預留休息時間，實際工時仍照常記錄。用滑鼠左鍵點選方格可手動加分。也可以為想培養或戒掉的習慣額外加減分。在首頁下方的圖表查看不同時期的平均分數，和過去的自己比較。

<sub>¹ 在 ChatGPT 等部分應用程式中，Effidots 可透過系統輔助功能辨識專案名稱、對話標題和內建瀏覽器的網頁標題。辨識範圍取決於介面配置與系統權限，可在 Effidots Timeline 時間線核對。</sub>

<p align="center">
  <a href="../../images/zh-TW/home.webp"><img src="../../images/zh-TW/home.webp" width="1080" alt="Effidots 首頁"></a><br>
  <sub>以開發者的真實資料為基礎，展示內容與原始紀錄不完全相同。</sub>
</p>

## 任務清單與心得筆記

單日和定期任務都顯示在首頁右側。計次任務在數字前加 `#`，例如「喝水#8杯」。在日曆方格按滑鼠右鍵，開啟當天的心得筆記，寫日記、插入圖片、設定假日或調整分數。

<p align="center">
  <a href="../../images/zh-TW/notes.webp"><img src="../../images/zh-TW/notes.webp" width="300" alt="示意圖 · 心得筆記與當日任務"></a><br>
  <sub>示意圖 · 心得筆記與當日任務</sub>
</p>

**日記合輯** · 點選年份切換按鈕旁的書本圖示 <img src="../../images/zh-TW/journal-icon.svg" width="18" height="18" alt="日記">，依日期瀏覽日記和圖片。如果所選日期沒有日記，會跳到最接近的一篇。

<p align="center">
  <a href="../../images/zh-TW/journal.webp"><img src="../../images/zh-TW/journal.webp" width="300" alt="示意圖 · 日記合輯"></a><br>
  <sub>示意圖 · 日記合輯</sub>
</p>

## 專注預約

和 Cold Turkey 類似，專注預約讓你趁頭腦清醒時先決定之後能用哪些應用程式和網頁。 **先設定常用的專注規則。** 專注採用白名單。從視窗標題選取關鍵字，允許需要的頁面，再用排除關鍵字限制其中的部分頁面。填寫應用程式名稱可能會開放整個應用程式。內建的「早睡約定」是限制最嚴格的規則。

**預約前建議先試用。** 未獲允許的視窗可能會縮到最小。試用隨時可停止，不消耗護身符，Effidots 本身不受限制。

可單次或定期預約。「工作時間」只累計在允許的視窗內活動的時間。「亮屏時間」只計螢幕開啟且未鎖定的時間。「自然時間」按原定時間結束，關機也不順延。

**建立預約時決定是否允許用護身符退出或取消，儲存後無法變更。** 若允許，取消預約用 1 個，提前結束用 2 個。緊急退出用 1 個，每 24 小時限 1 次，最多暫停 1 小時。啟用冷靜期後，以上操作都要等冷靜期結束才生效，等待期間限制仍然有效。

護身符不必購買。每月贈送 3 個，當月有效。每 4 枚勳章可兌換 1 個，兌換所得可跨月保留。

<p align="center">
  <a href="../../images/zh-TW/rules.webp"><img src="../../images/zh-TW/rules.webp" width="380" alt="示意圖 · 允許的關鍵字"></a>
  <a href="../../images/zh-TW/focus.webp"><img src="../../images/zh-TW/focus.webp" width="380" alt="示意圖 · 預約專注"></a><br>
  <sub>示意圖 · 允許的關鍵字 / 預約專注</sub>
</p>

關閉視窗或重新啟動電腦不會取消專注。專注結束前無法切換記錄模式、解除安裝 Effidots 或清除資料。

## Effidots Timeline 管理介面與影片回放

在「僅記錄標題」或「截圖模式」下，點選首頁記錄狀態即可開啟 **Effidots Timeline**。完全手動計分或專注期間無法開啟。

<p align="center">
  <a href="../../images/zh-TW/overview.webp"><img src="../../images/zh-TW/overview.webp" width="1080" alt="概覽"></a><br>
  <sub>利用率顯示工作時間占比，日曆則依個人工時目標自動計分。</sub>
</p>

**時間線** 可依應用程式名稱或視窗標題搜尋紀錄，並手動修正工作與休閒分類。小型分類器可從符合條件的標註中學習，特例和滑鼠鍵盤未操作的紀錄不參與學習。工作和休閒關鍵字只比對畫面標題，不必為每筆記錄設定規則。

<p align="center">
  <a href="../../images/zh-TW/timeline.webp"><img src="../../images/zh-TW/timeline.webp" width="1080" alt="示意圖 · 時間線節錄與分類"></a><br>
  <sub>示意圖 · 時間線節錄與分類</sub>
</p>

**影片回放** 需要已儲存的截圖。點選時間線上方播放圖示旁的日期，選擇有截圖的一天即可回放。可設定截圖保留天數，也可將連續截圖壓縮成影片，節省空間。新安裝預設關閉影片封存。可在 Effidots Timeline 的「設定 → 保留與封存」單獨開啟。

<p align="center">
  <a href="../../images/zh-TW/replay.webp"><img src="../../images/zh-TW/replay.webp" width="690" alt="示意圖 · 影片回放"></a><br>
  <sub>示意圖 · 影片回放</sub>
</p>

## 安裝與隱私

在 [GitHub](https://github.com/hejibin20/Effidots/releases/latest) 的 **Assets** 或 [Gitee](https://gitee.com/hejibin20/look_at_me-releases/releases) 最新正式版的附件中，依檔名結尾選擇安裝檔。首次啟動時請選擇記錄模式。

- **Windows x64** · `x64-setup.exe`
- **Ubuntu 22.04+ amd64** · `linux-amd64.deb` · glibc ≥ 2.35

* **截圖模式** · 自動統計工時、記錄視窗標題並儲存截圖供回放。聊天內容和通知也可能出現在截圖中。
* **僅記錄標題** · 記錄應用程式名稱和視窗標題，自動統計工時，不擷取畫面。
* **完全手動計分** · 自行評分，不記錄工時、視窗標題或截圖。

預設持續記錄。可在「設定 → 計分 → 記錄期間」指定起訖日期。截止日當天仍會記錄，之後自動停止，歷史紀錄會保留。一般專注、預約和每日自動專注須在記錄期間內完成。早睡約定和主動封鎖不受影響。

要停止自動記錄，點選首頁記錄狀態旁的齒輪，選擇「完全手動計分」。Ubuntu Wayland 截圖需要系統授權，若反覆提示，可改用「僅記錄標題」。

### 隱私與背景執行

- **系統匣圖示** · 自動記錄時會顯示系統匣圖示，關閉主視窗後仍會繼續記錄。系統匣圖示無法顯示時，Effidots 暫停記錄標題和擷取畫面。
- **本機儲存** · 日曆、日記、標題、截圖和影片都保存在本機。換電腦時可匯出備份，再到新電腦匯入。監測記錄和媒體需另存為 ZIP。
- **隱私與網路** · 更新和校時請求不含工作記錄。可在「設定 → 應用程式更新」關閉自動更新，進入「隱私與網路」查看連線紀錄或啟用離線模式。離線時，部分計分結算和新增專注可能需等待校時。
- **意見回饋** · 只有點選「送出」才會透過 FormSubmit 轉寄填寫的文字。該服務可看到 IP 位址，並保留提交紀錄 30 天。

## 開發初衷

GitHub 貢獻圖給了我最初的靈感。方格日曆是 Effidots 最早的功能。《Atomic Habits》、《Hooked》、《The Power of Habit》、多鄰國（Duolingo）的連續學習紀錄、Cold Turkey 和我買過的一把定時鎖也給了我啟發。

無論社群平台和應用程式是否刻意設計讓人上癮的機制，上網時都很容易分心。從網路中抽離，是我嚮往卻難以實現的生活方式。我希望 Effidots 能幫助我們做自己想做、計畫做的事。

## 適合以下使用者

1. 正在準備考試的人，例如研究所入學考試、公務人員考試、高中或大學入學考試等。
2. 喜歡訂計畫的人。
3. 需要遠離網路或遊戲的人。
4. 追求新生活方式的人。

## 聯絡與回饋

[hejibin20@mails.ucas.ac.cn](mailto:hejibin20@mails.ucas.ac.cn) · [回報問題](https://github.com/hejibin20/Effidots/issues/new) · [社群討論](https://github.com/hejibin20/Effidots/discussions)

歡迎到「設定 → 意見回饋」留言。遇到問題時，若能附上 Effidots 版本、作業系統和重現步驟，會很有幫助。分享截圖或記錄檔前，請隱去個人資訊。

[版權與使用授權](../../README.md#版权与使用许可--copyright-and-use)
