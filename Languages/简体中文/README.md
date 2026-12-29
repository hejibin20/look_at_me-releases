> 下载、问题反馈和社区讨论已迁至 [Effidots](https://github.com/hejibin20/Effidots)。本仓库继续为旧版客户端提供更新。

<p align="center">
  <a href="../../">English</a> · <strong>简体中文</strong> · <a href="../繁體中文/">繁體中文</a> · <a href="../日本語/">日本語</a> · <a href="../한국어/">한국어</a> · <a href="../Español/">Español</a> · <a href="../Français/">Français</a> · <a href="../Português/">Português (Brasil)</a>
</p>

<h1 align="center">Effidots</h1>
<p align="center"><sub>原名 Mirror</sub></p>
<p align="center">
  <strong>一个记录屏幕使用、跟踪工作投入、约束网络行为、培养长期习惯的个人应用，帮助你在学习、备考、科研时减少分心、增强自律。</strong><br>
  格子颜色代表当天得分。右键点格子，写今天的图文日记，安排明天的任务。预约专注时，可选择只累计在指定窗口内工作的时间。
</p>

<p align="center">
  <a href="https://github.com/hejibin20/Effidots/releases/latest"><img src="../../images/GitHub.svg" alt="下载 · GitHub" width="122"></a>&nbsp;&nbsp;<a href="https://gitee.com/hejibin20/look_at_me-releases/releases"><img src="../../images/Gitee.svg" alt="下载 · Gitee" width="122"></a><br>
  <sub>Windows x64 · Ubuntu 22.04+ amd64 · <a href="https://hejibin20.github.io/Effidots/zh-CN/">Effidots 官网</a> · <a href="https://github.com/hejibin20/Effidots/discussions">社区讨论</a><br>无需注册 · 记录保存在本机 · 三种记录模式可选</sub>
</p>

<p align="center">
  <a href="../../images/zh-CN/annual-report.png"><img src="../../images/zh-CN/annual-report.png" width="500" alt="2025 年度工作报告，全年 272 天有得分，最长连续 62 天"></a><br>
  <sub>从 Effidots 直接导出的年度工作报告示意图。工时与分数的关系取决于个人计分设置。</sub>
</p>

<p align="center">
  <a href="#工作日历">工作日历</a> &nbsp;·&nbsp; <a href="#任务清单与心得笔记">任务与笔记</a> &nbsp;·&nbsp; <a href="#专注预约">专注预约</a> &nbsp;·&nbsp; <a href="#effidots-timeline-后台与视频回放">后台与回放</a> &nbsp;·&nbsp; <a href="#安装与隐私">安装</a> &nbsp;·&nbsp; <a href="#开发初衷">开发初衷</a> &nbsp;·&nbsp; <a href="#适合以下用户使用">适合以下用户使用</a> &nbsp;·&nbsp; <a href="#联系与反馈">联系与反馈</a>
</p>

## 工作日历

Effidots用类似 GitHub 贡献图的彩色格子记录每天的工作投入。随着得分升高，格子从橙黄变成绿色、蓝色。你可以按计划完成情况手动打分，也可以让 Effidots 根据窗口标题¹ 统计工时、自动计分。两种方式可以同时使用。

自动计分时，达到每日理想工作时间得 1 分，每天最高 1.5 分。可以为每小时预留休息时间，实际工时仍按原样记录。左键点格子可手动加分。也可以为想培养或戒掉的习惯额外加减分。首页下方的图表可以查看不同阶段的平均分，和过去的自己比较。

<sub>¹ 在 ChatGPT 等部分应用中，Effidots 可通过系统辅助功能识别项目名、对话名和内置网页标题。识别范围取决于应用布局和系统权限，可在 Effidots Timeline 时间线核对。</sub>

<p align="center">
  <a href="../../images/zh-CN/home.webp"><img src="../../images/zh-CN/home.webp" width="1080" alt="Effidots 首页"></a><br>
  <sub>基于开发者的真实数据，展示内容与原始记录不完全一致。</sub>
</p>

## 任务清单与心得笔记

单日和定期任务都显示在首页右侧。计次任务在数字前加 `#`，例如「喝水#8杯」。右键点日历格子，打开当天的心得笔记，写日记、插入图片、设置假日或调整得分。

<p align="center">
  <a href="../../images/zh-CN/notes.webp"><img src="../../images/zh-CN/notes.webp" width="300" alt="示意图 · 心得笔记与当日任务"></a><br>
  <sub>示意图 · 心得笔记与当日任务</sub>
</p>

**日记合辑** · 点击年份切换按钮旁的书本图标 <img src="../../images/zh-CN/journal-icon.svg" width="18" height="18" alt="日记">，按日期浏览日记和图片。如果所选日期没有日记，会跳到离它最近的一篇。

<p align="center">
  <a href="../../images/zh-CN/journal.webp"><img src="../../images/zh-CN/journal.webp" width="300" alt="示意图 · 日记合辑"></a><br>
  <sub>示意图 · 日记合辑</sub>
</p>

## 专注预约

和 Cold Turkey 类似，专注预约让你趁头脑清醒时，先定好之后能用哪些应用和页面。 **先设置常用的专注规则。** 专注采用放行制。用窗口标题中的关键词放行需要的页面，再用排除词限制其中的部分页面。填应用名可能放行整个应用。内置的「早睡约定」是限制最严格的规则。

**预约前建议先试用。** 未放行的窗口可能被最小化。试用可随时停止，不消耗护身符，Effidots 本身不受限制。

可以单次或定期预约。按「工作时间」计时，只累计在放行窗口内活跃的时间。「亮屏时间」只计亮屏且未锁定的时间。「自然时间」到点结束，关机也不顺延。

**创建预约时决定是否允许用护身符退出或撤销，保存后不能更改。** 若允许，取消预约用 1 个，提前结束用 2 个。紧急退出用 1 个，每 24 小时最多 1 次，最多暂停 1 小时。设置退出冷静期后，以上操作均在等待结束后生效，期间仍受限制。

护身符无需购买。每月赠送 3 个，当月有效。每 4 枚勋章可兑换 1 个，兑换所得可跨月保留。

<p align="center">
  <a href="../../images/zh-CN/rules.webp"><img src="../../images/zh-CN/rules.webp" width="380" alt="示意图 · 放行关键词"></a>
  <a href="../../images/zh-CN/focus.webp"><img src="../../images/zh-CN/focus.webp" width="380" alt="示意图 · 专注预约"></a><br>
  <sub>示意图 · 放行关键词 / 专注预约</sub>
</p>

关闭窗口或重启电脑不会取消专注。专注结束前不能切换记录模式、卸载 Effidots 或清空数据。

## Effidots Timeline 后台与视频回放

在「只记录标题」或「截屏模式」下，点击首页记录状态即可打开 **Effidots Timeline**。完全手动打分模式下没有后台，专注期间也无法打开。

<p align="center">
  <a href="../../images/zh-CN/overview.webp"><img src="../../images/zh-CN/overview.webp" width="1080" alt="概览"></a><br>
  <sub>利用率显示工作时间占比，日历则按个人工时目标自动计分。</sub>
</p>

**时间线** · 按应用名或窗口标题搜索记录，手动修正工作或休闲分类。小分类器可从符合条件的标注中学习，特例和鼠键未动记录不参与学习。工作和休闲关键词只匹配界面标题，不必为每条记录设置规则。

<p align="center">
  <a href="../../images/zh-CN/timeline.webp"><img src="../../images/zh-CN/timeline.webp" width="1080" alt="示意图 · 时间线节选与分类"></a><br>
  <sub>示意图 · 时间线节选与分类</sub>
</p>

**视频回放** · 点击时间线上方播放图标旁的日期，选择有截图的一天即可回放。截图可设置保留天数，也可把连续截图压缩为视频，节省空间。新安装默认关闭视频归档。可在 Effidots Timeline 的「设置 → 保留与归档」单独开启。

<p align="center">
  <a href="../../images/zh-CN/replay.webp"><img src="../../images/zh-CN/replay.webp" width="690" alt="示意图 · 视频回放"></a><br>
  <sub>示意图 · 视频回放</sub>
</p>

## 安装与隐私

在 [GitHub](https://github.com/hejibin20/Effidots/releases/latest) 的 **Assets** 或 [Gitee](https://gitee.com/hejibin20/look_at_me-releases/releases) 的最新正式版中，按文件名末尾选择安装包。首次启动时选择记录模式。

- **Windows x64** · `x64-setup.exe`
- **Ubuntu 22.04+ amd64** · `linux-amd64.deb` · glibc ≥ 2.35

* **截屏模式** · 自动统计工时，记录窗口标题并保存截图，支持回放。聊天内容和通知也可能出现在截图中。
* **只记录标题** · 记录应用名和界面标题，自动统计工时，不截屏。
* **完全手动打分** · 自行打分，不记录工时、窗口标题或截图。

默认持续记录。可在「设置 → 计分 → 记录期限」指定起止日期。截止日当天仍记录，之后自动停止，历史保留。普通专注、预约和每日自动专注须在记录期内完成。早睡约定和主动屏蔽不受影响。

要停止自动记录，点首页记录状态旁的齿轮，选择「完全手动打分」。Ubuntu Wayland 截屏需要系统授权，若反复提示，可改用「只记录标题」。

### 隐私与后台运行

- **托盘图标** · 自动记录时，托盘会显示 Effidots 图标。关闭主窗口后记录继续，图标不可用时暂停采集标题和截图。
- **本机存储** · 日历、日记、标题、截图和视频保存在本机。换电脑时可导出备份，再到新电脑导入。后台记录、截图和视频需另存为监测 ZIP。
- **隐私与网络** · 更新和校时请求不含工作记录。可在「设置 → 应用更新」关闭自动检查和下载，也可在「隐私与网络」查看联网记录或启用离线模式。离线时，部分计分结算和新建专注可能需等待校时。
- **意见反馈** · 只有点击「发送」才会经 FormSubmit 转发填写的文字。该服务可见 IP 地址，保留提交记录 30 天。

## 开发初衷

GitHub 贡献图给了我最初的灵感。格子日历是 Effidots 最早的功能。《掌控习惯》（Atomic Habits）、《上瘾》、《习惯的力量》、多邻国（Duolingo）的连续学习记录、Cold Turkey 和我买过的一把定时锁也给了我启发。

无论社交平台和应用是否刻意设计让人上瘾的机制，上网时都很容易分心。从网络中抽离，是我向往却难以实现的生活方式。我希望 Effidots 能帮助我们做自己想做、计划做的事情。

## 适合以下用户使用

1. 正在准备考试的人，比如考研、考公、中考、高考等。
2. 喜欢设定计划的人。
3. 需要远离网络或者游戏的人。
4. 追求一种新的生活方式的人。

## 联系与反馈

[hejibin20@mails.ucas.ac.cn](mailto:hejibin20@mails.ucas.ac.cn) · [反馈问题](https://github.com/hejibin20/Effidots/issues/new) · [社区讨论](https://github.com/hejibin20/Effidots/discussions)

欢迎在「设置 → 意见反馈」留言。遇到问题时，若能附上 Effidots 版本、操作系统和复现步骤，会很有帮助。分享截图或日志前，请隐去个人信息。

[版权与使用许可](../../README.md#版权与使用许可--copyright-and-use)
