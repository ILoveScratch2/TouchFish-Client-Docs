---
sidebar_position: 1
---

# 安装指南

本指南将帮助你在不同平台上安装 TouchFish Client。

## Windows

### 系统要求

- Windows 10 或更高版本
- Microsoft Visual C++ Redistributable

### 安装步骤

#### 方法一：使用安装程序（推荐）

1. 前往 [Releases 页面](https://github.com/ILoveScratch2/TouchFish-Client/releases)
2. 下载最新版本的 `.exe` 安装文件
3. 双击运行安装程序
4. 按照安装向导完成安装

#### 方法二：便携版

1. 前往 [Releases 页面](https://github.com/ILoveScratch2/TouchFish-Client/releases)
2. 下载带有 `windows` 的 `.zip` 文件
3. 解压到你想要的位置（不要直接在压缩包中运行）
4. 运行 `touchfish_client.exe`

:::warning 注意
MSIX 安装包没有签名，不推荐使用！
:::

:::tip 提示
如果提示缺少 Visual C++ 库，请访问 [微软官方下载页面](https://learn.microsoft.com/zh-cn/cpp/windows/latest-supported-vc-redist?view=msvc-170) 下载安装。
:::

## macOS

### 系统要求

- macOS 10.14 或更高版本

### 安装步骤

1. 前往 [Releases 页面](https://github.com/ILoveScratch2/TouchFish-Client/releases)
2. 下载带有 `macos` 的文件
3. 解压并将 TouchFish.app 拖入应用程序文件夹
4. 首次运行时，右键点击应用并选择"打开"

:::info 提示
由于应用未签名，你可能需要在"系统偏好设置" → "安全性与隐私"中允许运行此应用。
:::

## Linux

### 系统要求

- 支持主流 Linux 发行版

### 安装步骤

1. 前往 [Releases 页面](https://github.com/ILoveScratch2/TouchFish-Client/releases)
2. 下载带有 `linux` 的文件
3. 解压文件
4. 在终端中运行：

```bash
chmod +x touchfish_client
./touchfish_client
```

## Android

### 系统要求

- Android 7.0 (API 24) 或更高版本
- 推荐 Android 10 或更高版本以获得最佳体验

### 安装步骤

1. 前往 [Releases 页面](https://github.com/ILoveScratch2/TouchFish-Client/releases)
2. 下载 `.apk` 文件
3. 在设备上允许安装未知来源应用
4. 点击 APK 文件完成安装

:::tip 高级用户
如果你熟悉 AAB 格式，也可以下载 `.aab` 文件通过 bundletool 安装。
:::

如果无法在 Android 设备上正常安装，可使用 Web 版本并添加到主屏幕。

如果 Android 设备安装遇到问题，请参考 [常见问题](./faq.md) 中的相关解决方案。

## iOS

iOS 版本目前由于没有 Apple 设备进行测试，尚未开发。敬请期待！

如需在 iOS 上使用 TouchFish Client，可使用 Web 版本并添加到主屏幕。

## 验证安装

安装完成后，启动 TouchFish Client：

1. 首次启动会要求配置服务器地址
2. 输入你的 TouchFish 服务器地址
3. 完成配置后即可开始使用

## 遇到问题？

如果在安装过程中遇到问题，请查看：

- [常见问题](./faq.md)
- [GitHub Issues](https://github.com/ILoveScratch2/TouchFish-Client/issues)
