# Mirror

Mirror 是一款本地使用的日历和专注工具。你可以记录待办、得分和心得，也可以提前预约一段专注时间。

**[下载最新版](https://github.com/hejibin20/look_at_me-releases/releases/latest)** · [查看版本记录](https://github.com/hejibin20/look_at_me-releases/releases) · [反馈问题](https://github.com/hejibin20/look_at_me-releases/issues/new)

## 下载和安装

在发行页的 **Assets** 中，Windows x64 用户下载以 `x64-setup.exe` 结尾的安装包，Ubuntu amd64 用户下载以 `linux-amd64.deb` 结尾的安装包。

已安装 Mirror 的用户可以从 **设置 → 应用更新** 检查新版。应用会校验更新签名，安装前会请你确认。覆盖升级会保留本机数据。

## 开始使用

1. **选择记录模式。** 完全手动打分、只记录窗口标题、或允许截屏并使用自动计分，都可以从设置切换。
2. **记录今天。** 在今日任务清单勾选已完成的任务。右键日历上的日期可以写心得。
3. **安排一段专注时间。** 从「专注模式」选择规则、设定时长。常用规则可以保存，也能用于单次预约和定期约定。

使用自动计分时，可以从「自动计分」打开 Look At Me，在时间线里复核分类。GNOME Wayland 用户首次启用截屏时，需要在系统弹窗里选择共享的屏幕。

## 数据和隐私

日历、窗口标题、截图和归档视频保存在本机。截屏模式会记录所选屏幕中可见的内容。可以在 Look At Me 设置敏感应用和标题关键词，命中时会跳过采样。

电脑版可以导出日历和 Look At Me 备份。完整备份可能包含窗口标题、截图和视频。需要重置或卸载时，从应用的「卸载与重置」选择对应操作。

反馈问题时，请注明 Mirror 版本、操作系统和复现步骤。分享截图前，请先遮住个人信息。

## 版权与使用许可 · Copyright and use

© 2026 hejibin20. All rights reserved.

Mirror 是闭源软件。你可以出于个人需要在自己的设备上下载安装和使用，也欢迎分享[GitHub 官方下载页](https://github.com/hejibin20/look_at_me-releases/releases)或 [Gitee 官方下载页](https://gitee.com/hejibin20/look_at_me-releases/releases)。除法律允许的情形外，未经授权，不得复制、修改或重新分发 Mirror 的专有代码和原创美术资源。

本声明适用于 Mirror 已发布及未来发布的各个版本中著作权人依法享有权利的内容。各版本已有的授权及第三方组件许可不受影响。

Mirror is proprietary software. You may download, install and use it on your own devices for personal use. Please share the official download links. Except where permitted by law, copying, modifying or redistributing Mirror’s proprietary code or original artwork requires permission.

This notice covers content in all past and future versions of Mirror to which the copyright holder holds rights under applicable law. Existing permissions for each version and third-party licenses remain unaffected.

### 第三方组件 · Third-party components

第三方组件按各自的许可协议分发。上述限制不影响这些协议赋予你的权利。Mirror 通过独立进程调用 [FFmpeg 和 FFprobe](https://ffmpeg.org/)。采用新版打包流程的安装包在视频工具旁提供 `GPL-3.0.txt`、`THIRD-PARTY.txt` 和 `FFmpeg-source.zip`，含对应的 FFmpeg 和 x264 源码、构建脚本及校验值。

Third-party components retain their own licenses. Mirror’s terms do not limit your rights under those licenses. Mirror runs FFmpeg and FFprobe as separate programs. Installers using the new distribution process include the GNU GPL v3 license, third-party notices and the corresponding FFmpeg and x264 source code, build script and checksums in the files listed above.
