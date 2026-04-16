# Mapbox + MapGPU 项目 Git 工作流

## 分支策略

### 主要分支
- `main` - 生产就绪代码
- `develop` - 开发集成分支

### 支持分支
- `feature/*` - 新功能开发
- `bugfix/*` - bug 修复
- `hotfix/*` - 紧急修复
- `release/*` - 发布准备

## 提交规范

使用 Conventional Commits 规范：

### 提交类型
- `feat:` - 新功能
- `fix:` - bug 修复
- `docs:` - 文档更新
- `style:` - 代码格式（不影响功能）
- `refactor:` - 代码重构
- `test:` - 测试相关
- `chore:` - 构建过程或辅助工具

### 提交示例
```
feat: add WebGPU renderer support
fix: resolve memory leak in tile cache
docs: update installation guide
style: format code with prettier
refactor: extract tile service to separate module
test: add unit tests for utils
chore: update dependencies
```

## 工作流程

### 1. 开发新功能
```bash
# 从 develop 分支创建特性分支
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name

# 开发并提交
git add .
git commit -m "feat: add your feature"

# 推送到远程
git push origin feature/your-feature-name
```

### 2. 创建 Pull Request
1. 在 GitHub 上创建 PR
2. 目标分支：`develop`
3. 添加描述和测试说明
4. 等待代码审查

### 3. 代码合并
- 需要至少一个审查通过
- 所有测试必须通过
- 解决所有评论后再合并

### 4. 发布流程
```bash
# 创建发布分支
git checkout develop
git checkout -b release/v1.0.0

# 更新版本号
npm version patch  # 或 minor, major

# 合并到 main
git checkout main
git merge --no-ff release/v1.0.0
git tag -a v1.0.0 -m "Release v1.0.0"

# 合并回 develop
git checkout develop
git merge --no-ff release/v1.0.0

# 删除发布分支
git branch -d release/v1.0.0
```

## 代码审查指南

### 审查重点
1. **功能正确性**
   - 是否实现了需求
   - 是否有边界情况处理
   - 是否有安全风险

2. **代码质量**
   - 是否符合代码规范
   - 是否有重复代码
   - 命名是否清晰

3. **测试覆盖**
   - 是否有单元测试
   - 测试是否充分
   - 是否有集成测试

4. **性能影响**
   - 是否有性能问题
   - 内存使用是否合理
   - 是否有优化空间

5. **文档更新**
   - README 是否更新
   - API 文档是否更新
   - 注释是否清晰

### 审查流程
1. **初步检查**：检查代码规范、测试、文档
2. **功能测试**：运行测试，手动测试功能
3. **深入审查**：检查算法、性能、安全性
4. **提出建议**：给出具体的改进建议
5. **批准合并**：所有问题解决后批准

## 冲突解决

### 预防冲突
1. 频繁拉取最新代码
2. 小步提交，避免大改动
3. 及时沟通协调

### 解决冲突
```bash
# 拉取最新代码
git pull origin develop

# 解决冲突
# 编辑冲突文件
# 标记冲突已解决
git add .

# 继续合并
git commit
```

## 工具配置

### Git Hooks
项目配置了以下 Git Hooks：
- `pre-commit`：运行代码检查和格式化
- `commit-msg`：检查提交信息格式
- `pre-push`：运行测试

### 编辑器配置
建议使用以下编辑器配置：

#### VS Code
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 最佳实践

### 提交规范
1. **原子提交**：每个提交只做一件事
2. **描述清晰**：提交信息说明做了什么和为什么
3. **关联 Issue**：在提交信息中引用相关 Issue

### 分支管理
1. **及时删除**：合并后删除特性分支
2. **保持同步**：定期同步 develop 分支
3. **避免长分支**：特性分支生命周期不超过 2 周

### 代码质量
1. **提前审查**：在 PR 前自我审查
2. **测试驱动**：先写测试，再写代码
3. **持续集成**：确保 CI 通过

## 紧急情况处理

### Hotfix 流程
```bash
# 从 main 创建 hotfix 分支
git checkout main
git checkout -b hotfix/urgent-fix

# 修复并提交
git add .
git commit -m "fix: urgent fix for critical issue"

# 合并到 main 和 develop
git checkout main
git merge --no-ff hotfix/urgent-fix
git tag -a v1.0.1 -m "Hotfix v1.0.1"

git checkout develop
git merge --no-ff hotfix/urgent-fix

# 删除 hotfix 分支
git branch -d hotfix/urgent-fix
```

## 相关资源

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Flow](https://nvie.com/posts/a-successful-git-branching-model/)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [Git Best Practices](https://github.com/agis/git-style-guide)