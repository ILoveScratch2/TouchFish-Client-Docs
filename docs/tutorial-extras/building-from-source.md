---
sidebar_position: 2
---

# 从源代码构建

如果你想从源代码构建 TouchFish Client，本指南将帮助你完成整个过程。

## 前置要求

### 必需工具

1. **Flutter SDK**
   - 版本：3.10.7 或更高
   - 下载：https://flutter.dev/docs/get-started/install

2. **Git**
   - 用于克隆仓库
   - 下载：https://git-scm.com/

### 平台特定要求

#### Windows
- Visual Studio 2022（包含 C++ 组件）
- Windows 10 SDK

#### macOS
- Xcode 14 或更高版本
- CocoaPods

#### Linux
- 必需的开发库：
```bash
sudo apt-get install clang cmake ninja-build pkg-config libgtk-3-dev
```

#### Android
- Android SDK
- Android Studio 或命令行工具

#### iOS
- macOS
- Xcode
- 有效的 Apple Developer 账号（用于真机测试）

## 获取源代码

### 克隆仓库

```bash
git clone https://github.com/ILoveScratch2/TouchFish-Client.git
cd TouchFish-Client
```

### 检出特定版本（可选）

```bash
# 查看所有标签/版本
git tag

# 检出特定版本
git checkout v0.0.1
```

## 配置环境

### 验证 Flutter 安装

```bash
flutter doctor
```

确保所有必需的组件都已正确安装。

### 安装依赖

```bash
flutter pub get
```

这将下载并安装所有项目依赖。

## 构建应用

### 开发模式运行

```bash
# 查看可用设备
flutter devices

# 运行应用
flutter run

# 指定设备运行
flutter run -d <device-id>
```

### 构建 Windows 应用

**调试版本：**
```bash
flutter build windows --debug
```

**发布版本：**
```bash
flutter build windows --release
```

构建产物位于：`build/windows/runner/Release/`

### 构建 macOS 应用

**调试版本：**
```bash
flutter build macos --debug
```

**发布版本：**
```bash
flutter build macos --release
```

构建产物位于：`build/macos/Build/Products/Release/`

### 构建 Linux 应用

**调试版本：**
```bash
flutter build linux --debug
```

**发布版本：**
```bash
flutter build linux --release
```

构建产物位于：`build/linux/x64/release/bundle/`

### 构建 Android 应用

**APK（调试版）：**
```bash
flutter build apk --debug
```

**APK（发布版）：**
```bash
flutter build apk --release
```

**AAB（发布版）：**
```bash
flutter build appbundle --release
```

构建产物位于：`build/app/outputs/`

:::tip 签名
发布版本需要正确配置签名。
:::

### 获取帮助

如果遇到构建问题：

1. 查看 [GitHub Issues](https://github.com/ILoveScratch2/TouchFish-Client/issues)
2. 检查 Flutter 官方文档
3. 提交新的 Issue 并附上详细的错误日志

## 持续集成

项目包含 GitHub Actions 配置，可以自动构建：

- 查看 `.github/workflows/` 目录
- 每次推送都会触发自动构建

