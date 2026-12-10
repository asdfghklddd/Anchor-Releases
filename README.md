# Anchor 安可 · 官方发布与内测下载

> 把专注进度轻轻锚定在 iPhone 与 Mac 之间。  
> Anchor your focus gently across iPhone and Mac.

本仓库仅用于发布 **Anchor 安可** 的公开安装包、版本更新日志与社区内测入口（源码仓库保持私有）。

---

## 下载安装 · Download

### macOS 版（独立公证 DMG / TestFlight）

- **最新版下载**：前往本仓库右侧 **[Releases](../../releases/latest)** 下载 `Anchor-macOS-*.dmg`
- **系统要求**：macOS 26.0 或以上（Apple Silicon）
- **轻量安装与按需下载模型**：自 Build 9 起，应用安装包精简至约 40 MB；本地 `Qwen3.5-2B` 端侧模型改为在「设置」中按需一键下载（自动支持镜像切换）并在独立位置跨版本保留，后续更新只需覆盖几十 MB 的主程序，无需反复重下大模型。
- **安装方式**：
  1. 双击打开 `.dmg` 镜像，将 `Anchor macOS.app` 拖入右侧 `Applications`（应用程序）文件夹；
  2. 安装包已经过 Apple Developer ID 签名与官方公证（Notarized），可直接在「应用程序」中双击打开；
  3. 启动后它会在屏幕顶部**刘海 / 菜单栏**常驻（不占 Dock 图标），鼠标移到屏幕顶部中央或按 `⌃⌥A` 即可展开浮窗，点击右上角齿轮按钮打开「设置」。

### iPhone / Mac 版（TestFlight 公开测试）

- **TestFlight 公开邀请链接**：https://testflight.apple.com/join/jAFdKaxs
- **系统要求**：iOS 26.0+ / macOS 26.0+
- **加入步骤**：在 iPhone 或 Mac 上安装 Apple 官方 **TestFlight** App，再打开上方链接即可一键安装或直接覆盖更新 **Anchor安可**（无需先卸载旧版本）。

---

## 快速上手 · Quick Start

1. 在 iPhone 与 Mac 上分别安装并启动 Anchor，开启蓝牙与 Wi-Fi；
2. 点击 Mac 顶部浮窗右上角齿轮进入「设置」，按需授权本地工作目录；
3. 两台设备靠近时会自动通过加密近场连接配对，也可在 Mac 设置页点击生成 6 位配对码在 iPhone 端输入绑定；
4. 若两台设备登录同一 Apple ID 并开启 iCloud，即可自动启用个人私有 CloudKit 跨网络同步。

---

## 安全与隐私边界 · Security & Privacy

- **端到端加密近场通信**：iPhone 与 Mac 之间的蓝牙 / 局域网（`_anchor._tcp`）直连使用 Apple `CryptoKit`（Curve25519 + ChaChaPoly）加密。
- **个人 iCloud 私有数据库**：跨网络同步仅使用你本人 Apple ID 下的 iCloud 私有容器，不经过任何开发者自建服务器。
- **macOS 沙盒与显式授权**：macOS 版运行在系统 App Sandbox 内，通过 Security-Scoped Bookmarks 仅读取你在设置页主动选择并授权的目录。
- **无账号、无广告、无追踪**：不收集行为统计或用户个人数据。

---

## 系统要求与语言 · Compatibility

- **iOS**：iOS 26.0+
- **macOS**：macOS 26.0+
- **支持语言**：简体中文、English

---

## 反馈与支持 · Feedback & Support

- 遇到任何安装、配对、同步或体验问题，欢迎在本仓库提交 **[Issue](../../issues)**；
- 或发送邮件至：`2720534324@qq.com` / `pxuanchien108@gmail.com`
- 官网与隐私政策：https://anchorapp.website/
