<p align="center">
  <strong>English</strong> · <a href="i18n/zh-CN.md">简体中文</a> · <a href="i18n/zh-TW.md">繁體中文</a> · <a href="i18n/ja-JP.md">日本語</a> · <a href="i18n/ko-KR.md">한국어</a> · <a href="i18n/es-ES.md">Español</a> · <a href="i18n/fr-FR.md">Français</a> · <a href="i18n/pt-BR.md">Português (Brasil)</a>
</p>

<h1 align="center">Mirror</h1>

<p align="center">
  <strong>A GitHub-style activity calendar for your work</strong><br>
  Each square represents one day. As your score rises, the color shifts from orange and yellow to green and blue.
</p>

<p align="center">
  <a href="https://github.com/hejibin20/look_at_me-releases/releases/latest"><img src="images/GitHub.svg" alt="Download · GitHub" width="122"></a><br>
  <sub>Windows x64 &nbsp; · &nbsp; Ubuntu amd64</sub>
</p>

<p align="center">
  <a href="images/en-US/calendar.jpg"><img src="images/en-US/calendar.jpg" width="1080" alt="Example · Work calendar"></a><br>
  <sub>Example · Work calendar · Screenshots use sample data.</sub>
</p>

<p align="center">
  <a href="#how-the-calendar-works">Work calendar</a> &nbsp;·&nbsp; <a href="#schedule-a-focus-session">Scheduled focus</a> &nbsp;·&nbsp; <a href="#look-at-me-and-daily-replay">Look At Me and replay</a> &nbsp;·&nbsp; <a href="#tasks-notes-and-diary">Tasks and notes</a> &nbsp;·&nbsp; <a href="#installation-and-privacy">Installation</a> &nbsp;·&nbsp; <a href="#contact">Contact</a>
</p>

## How the calendar works

Mirror uses app names and window titles to distinguish work from leisure. It can track time spent writing, reading papers or looking up references. No sign-up or GitHub account is required. Set a local password to help protect your records.

**What determines a square’s color?** Each square reflects the day’s total score. With proportional scoring and a 6-hour goal, 4 hours and 30 minutes of work earn **0.75 points**. The daily limit is 1.5 points, including task bonuses.

Score each day yourself or let Mirror calculate points from your recorded work time. You can add points manually in either mode, except during a focus session.

The charts show daily scores and weekly, monthly or yearly averages. The weekly ranking compares your current week with previous weeks.

<p align="center">
  <a href="images/en-US/home.jpg"><img src="images/en-US/home.jpg" width="1080" alt="Example · Dashboard"></a><br>
  <sub>Example · Dashboard</sub>
</p>

## Schedule a focus session

Set a start time, a duration and a rule for a single session or a weekly schedule. Mirror matches app names and window titles against your list of allowed keywords. If you select **Work time**, the timer advances only while you actively use an allowed window.

| Example · Allowed keywords | Example · Scheduled focus |
| :---: | :---: |
| [![Example · Allowed keywords](images/en-US/rules.jpg)](images/en-US/rules.jpg) | [![Example · Scheduled focus](images/en-US/focus.jpg)](images/en-US/focus.jpg) |

> **Test the rule for 5 minutes first.** Windows outside the allowed list may be minimized, and your browser may switch to a new tab. You can stop the trial at any time.

You get 3 shields each month. Canceling a session costs **1 shield** before it starts and **2 shields** once it’s running. Emergency exit costs 1 shield and pauses the session for up to an hour, once per 24 hours.

Closing the window or restarting your computer won’t cancel a session. Until it ends, you can’t change recording modes, uninstall Mirror or clear its data.

## Look At Me and daily replay

**Look At Me** is available in **Titles only** and **Screenshots** modes. Click the recording status on the home screen to open it. Access is disabled during focus sessions.

**Overview** shows the percentage of recorded time spent working. It excludes time away and counts unclassified activity and time without keyboard or mouse input as leisure until you reclassify them.

<p align="center">
  <a href="images/en-US/overview.jpg"><img src="images/en-US/overview.jpg" width="1080" alt="Example · Work accounted for 4 h 30 min of the 7 h 30 min recorded (60%)"></a><br>
  <sub>Example · Work accounted for 4 h 30 min of the 7 h 30 min recorded (60%)</sub>
</p>

**Timeline** lets you search by app name or window title and correct work or leisure labels.

<p align="center">
  <a href="images/en-US/timeline.jpg"><img src="images/en-US/timeline.jpg" width="1080" alt="Example · A selection of timeline entries"></a><br>
  <sub>Example · A selection of timeline entries</sub>
</p>

**Replay** uses saved screenshots. Click the date next to the play icon and select a day with screenshots.

<p align="center">
  <a href="images/en-US/replay.gif"><img src="images/en-US/replay.gif" width="690" alt="Example · Daily replay"></a><br>
  <sub>Example · Daily replay</sub>
</p>

Video archiving is off on a fresh install. Enable it separately in Look At Me under Settings → Retention and archive.

## Tasks, notes and diary

**Tasks** · Add one-time or recurring tasks. For a recurring task, choose the date range and weekdays. Include a single number from 2 to 24 in the task name, using digits 0–9, to get one checkbox per repetition.

**Notes** · Right-click a date to review tasks, manage recurring tasks, mark a day off or adjust the score. Write a diary entry and insert or paste images, then select **Save note**.

<p align="center">
  <a href="images/en-US/notes.jpg"><img src="images/en-US/notes.jpg" width="760" alt="Example · Notes and tasks for one day"></a><br>
  <sub>Example · Notes and tasks for one day</sub>
</p>

**Diary** · Use the book icon beside the year controls to browse entries and images by date. If there’s no entry for the date you select, Mirror opens the nearest one.

<p align="center">
  <a href="images/en-US/journal.jpg"><img src="images/en-US/journal.jpg" width="460" alt="Example · Diary entries by date"></a><br>
  <sub>Example · Diary entries by date</sub>
</p>

## Installation and privacy

Open **Assets** on [GitHub](https://github.com/hejibin20/look_at_me-releases/releases/latest). Choose the installer with the filename ending shown below. Select a recording mode on first launch.

- **Windows x64** · `x64-setup.exe`
- **Ubuntu amd64** · `linux-amd64.deb` · Ubuntu 24.04+ · glibc ≥ 2.39

**Screenshots** · Records work time, window titles and screenshots for replay. Messages and notifications may appear in screenshots.

**Titles only** · Tracks work time using app names and window titles without taking screenshots.

**Fully manual** · Enter scores yourself. Mirror records no work time, window titles or screenshots.

To stop automatic recording, click the gear next to the recording status on the home screen and select **Fully manual**. On Ubuntu Wayland, screen capture also requires permission to share a screen.

### Privacy and background activity

- **Tray icon** · Mirror keeps its icon in the system tray while it runs in the background. In automatic recording modes, closing the main window does not stop recording.
- **Local storage** · Your calendar, journal, window titles, screenshots and archived videos stay on this computer.
- **Updates** · To turn off automatic update checks and downloads, go to **Settings → App updates** and clear **Automatically check and download updates**. You can still check for updates manually.

## Why I built Mirror

GitHub’s contribution graph inspired me to build a similar calendar for my daily work. It was the first feature I built for Mirror. I’ve spent two years testing and refining it in daily use.

I enjoy reading about habits. *Atomic Habits*, *Hooked*, *The Power of Habit* and Duolingo’s learning streaks all influenced how Mirror shows progress over time.

Whether or not social platforms are designed to be addictive, it’s easy to get sidetracked online and hard to stop. Blocking one site often just means browsing another.

My experience with Cold Turkey and similar tools led me to build scheduled focus around an allowlist. I can decide in advance, with a clear head, when to focus and which windows I’ll need. Once confirmed, a session is hard to cancel on impulse.

I think it’s still worth the effort to understand things for ourselves. We don’t need to study every subject in depth, but even when AI supplies the answer, we need time to read it carefully and without distractions.

## Contact

[hejibin20@mails.ucas.ac.cn](mailto:hejibin20@mails.ucas.ac.cn) · [Report an issue](https://github.com/hejibin20/look_at_me-releases/issues/new)

For bug reports, include your Mirror version, operating system and steps to reproduce the issue. Remove private information from screenshots and logs before sharing them.

## 版权与使用许可 · Copyright and use

© 2026 hejibin20. All rights reserved.

Mirror 是闭源软件。你可以出于个人需要在自己的设备上下载安装和使用，也欢迎分享[GitHub 官方下载页](https://github.com/hejibin20/look_at_me-releases/releases)。除法律允许的情形外，未经授权，不得复制、修改或重新分发 Mirror 的专有代码和原创美术资源。

本声明适用于 Mirror 已发布及未来发布的各个版本中著作权人依法享有权利的内容。各版本已有的授权及第三方组件许可不受影响。

Mirror is proprietary software. You may download, install and use it on your own devices for personal use. Please share the official download links. Except where permitted by law, copying, modifying or redistributing Mirror’s proprietary code or original artwork requires permission.

This notice covers content in all past and future versions of Mirror to which the copyright holder holds rights under applicable law. Existing permissions for each version and third-party licenses remain unaffected.

### 第三方组件 · Third-party components

第三方组件按各自的许可协议分发。上述限制不影响这些协议赋予你的权利。Mirror 通过独立进程调用 [FFmpeg 和 FFprobe](https://ffmpeg.org/)。采用新版打包流程的安装包在视频工具旁提供 `GPL-3.0.txt`、`THIRD-PARTY.txt` 和 `FFmpeg-source.zip`，含对应的 FFmpeg 和 x264 源码、构建脚本及校验值。

Third-party components retain their own licenses. Mirror’s terms do not limit your rights under those licenses. Mirror runs FFmpeg and FFprobe as separate programs. Installers using the new distribution process include the GNU GPL v3 license, third-party notices and the corresponding FFmpeg and x264 source code, build script and checksums in the files listed above.
