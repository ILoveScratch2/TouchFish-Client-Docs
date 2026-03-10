---
sidebar_position: 3
---

# 贡献指南

感谢你对 TouchFish Client 项目的兴趣！我们欢迎各种形式的贡献。

## 贡献方式

### 报告问题

发现 Bug？有功能建议？请通过以下方式报告：

1. 访问 [GitHub Issues](https://github.com/ILoveScratch2/TouchFish-Client/issues)
2. 搜索是否已有类似问题
3. 如果没有，创建新的 Issue

**Bug 报告应包含：**
- 清晰的标题和描述
- 复现步骤
- 预期行为 vs 实际行为
- 截图或录屏（如适用）
- 环境信息：
  - 操作系统和版本
  - 应用版本
  - 设备型号（移动端）

**功能建议应包含：**
- 功能的详细描述
- 使用场景
- 为什么这个功能有用
- 可能的实现方案（可选）

### 提交代码

我们欢迎 Pull Request！请遵循以下流程：

1. **Fork 仓库**
   ```bash
   # 在 GitHub 上 Fork 仓库
   # 然后克隆你的 Fork
   git clone https://github.com/你的用户名/TouchFish-Client.git
   cd TouchFish-Client
   ```

2. **创建分支**
   ```bash
   # 从 main 分支创建功能分支
   git checkout -b feature/你的功能名称
   
   # 或者 bug 修复分支
   git checkout -b fix/bug描述
   ```

3. **进行修改**
   - 编写代码
   - 更新文档

4. **提交更改**
   ```bash
   git add .
   git commit -m "描述你的更改"
   ```
   
   提交信息规范见[提交规范](#提交规范)。

5. **推送到 GitHub**
   ```bash
   git push origin feature/你的功能名称
   ```

6. **创建 Pull Request**
   - 在 GitHub 上创建 Pull Request
   - 填写 PR 模板
   - 等待审核

## 开发环境设置

### 安装依赖

```bash
# 克隆仓库
git clone https://github.com/ILoveScratch2/TouchFish-Client.git
cd TouchFish-Client

# 安装 Flutter 依赖
flutter pub get
```

### 运行开发服务器

```bash
flutter run
```
## 提交规范

使用语义化提交信息（Conventional Commits）：

### 提交类型

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `perf`: 性能优化
- `test`: 添加或修改测试
- `chore`: 构建过程或辅助工具的变动

### 提交信息格式

```
<类型>(<范围>): <简短描述>

<详细描述>

<备注>
```

**示例：**

```
feat(chat): 添加消息引用回复功能

- 长按消息可选择引用回复
- 引用的消息会显示在输入框上方
- 支持取消引用

Closes #123
```

```
fix(login): 修复登录失败后无法重试的问题

当网络请求失败时，登录按钮保持禁用状态。
现在会在请求完成后恢复按钮状态。

Fixes #456
```

## Pull Request 指南

### PR 标题

使用与提交信息相同的格式：

```
feat(chat): 添加消息引用回复功能
```

### PR 描述

使用 PR 模板，包含：

1. **更改说明**
   - 做了什么
   - 为什么这样做
   - 如何实现的

2. **测试**
   - 如何测试这些更改
   - 添加了哪些测试

3. **截图**（如适用）
   - 功能演示
   - 前后对比

4. **关联 Issue**
   ```
   Closes #123
   Fixes #456
   Related to #789
   ```

5. **检查清单**
   - [ ] 代码遵循项目规范
   - [ ] 添加了必要的测试
   - [ ] 更新了文档
   - [ ] 通过了所有测试
   - [ ] 没有引入新的警告

### 审核流程

1. **自动检查**
   - CI/CD 自动运行测试
   - 代码质量检查
   - 构建验证

2. **代码审核**
   - 维护者会审核你的代码
   - 可能会提出修改建议
   - 请及时响应反馈

3. **合并**
   - 审核通过后会被合并
   - 你的贡献将出现在下一个版本中

## 文档贡献

文档同样重要！你可以：

- 修正错误
- 改进表述
- 添加示例
- 翻译文档

文档位于 `docs/` 目录，使用 Markdown 编写。

## 参与讨论

- **GitHub Discussions**: 讨论功能设计和想法
- **GitHub Issues**: 报告问题和追踪进度
- **Pull Requests**: 代码审核和讨论

## 许可证

通过贡献代码，你同意你的贡献将在 [GNU AGPL-3.0](https://github.com/ILoveScratch2/TouchFish-Client/blob/main/LICENSE) 许可证下发布。

## 认可贡献者

所有贡献者都会在 [CONTRIBUTORS.md](https://github.com/ILoveScratch2/TouchFish-Client/blob/main/CONTRIBUTORS.md) 中被列出。

## 联系方式

有问题或需要帮助？

- 通过 GitHub Issues 联系
- 在 GitHub Discussions 发起讨论

---

感谢你的贡献！

每一个贡献，无论大小，都让 TouchFish Client 变得更好。
