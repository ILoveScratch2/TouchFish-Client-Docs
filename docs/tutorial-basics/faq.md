---
sidebar_position: 4
---

# 常见问题

## 安装

### Windows 提示缺少 DLL 文件

**问题**：启动时提示缺少 `VCRUNTIME140.dll` 或类似文件。

**解决方案**：

下载并安装 [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/zh-cn/cpp/windows/latest-supported-vc-redist?view=msvc-170) 。

安装完成后，无需重启，直接尝试运行即可！

## 连接问题

### 无法连接到服务器

**问题**：显示“连接失败”或“无法访问服务器”。

**检查**：
服务器地址是否正确
服务器是否正在运行
网络连接是否正常
服务器端口是否开放

```bash
# 测试服务器连接
ping touchfish.xin
```

### 频繁掉线

**问题**：使用过程中频繁断开连接。

**解决方案**：
检查网络稳定性
尝试切换网络（WiFi/移动数据）
更新到最新版本
联系服务器管理员检查服务器状态
如果确认为 TouchFish Client 问题，请提交 Issue

### 消息通知不显示

**问题**：收到新消息但没有通知。

**检查**：
系统通知权限已开启
应用通知设置已启用
免打扰/专注模式已关闭
应用不在后台白名单中（仅移动端）
设备电量优化未限制应用通知（仅移动端）
应用内通知设置正确，且应用正在运行


## 仍然无法解决？

如果以上方案都无法解决你的问题：

1. 查看 [GitHub Issues](https://github.com/ILoveScratch2/TouchFish-Client/issues)
2. 提交新的 Issue 描述你的问题
3. 加入我们的社区寻求帮助
4. 联系开发团队

提交 Issue 时请包含：
- 操作系统和版本
- TouchFish Client 版本
- 问题详细描述
- 复现步骤
- 截图或日志（如果可能）

---

祝你使用愉快！如果你有任何建议，欢迎告诉我们。
