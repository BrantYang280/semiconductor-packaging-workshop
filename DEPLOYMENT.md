# 半导体封测工艺学习网站 - 部署指南

## 概述

此项目是一个完全静态的单页应用（SPA），可以部署到任何静态托管服务。本指南重点介绍如何部署到 **Vercel**（推荐）。

## 前提条件

1. **Git 账户**：使用 GitHub、GitLab 或 Bitbucket
2. **Vercel 账户**：在 https://vercel.com 上创建账户（与 GitHub 集成）
3. **本地 Git 仓库**：项目已初始化为 Git 仓库

## 部署步骤

### 1. 准备项目

#### 1.1 初始化 Git 仓库（如果未初始化）
```bash
cd c:\semiconductor-packaging-workshop
git init
```

#### 1.2 添加远程仓库
```bash
# 如果使用 GitHub（推荐）
git remote add origin https://github.com/YOUR_USERNAME/semiconductor-packaging-workshop.git

# 或使用 GitLab
git remote add origin https://gitlab.com/YOUR_USERNAME/semiconductor-packaging-workshop.git
```

#### 1.3 提交所有文件
```bash
git add .
git commit -m "Initial commit: Semiconductor packaging and testing learning workshop

- 30 core concepts with complete metadata
- 4 learning modes: Learn, Flashcard, Index, Progress
- PWA support with offline capability
- Fully responsive design
- SEO optimized
- SKILL.md enterprise framework implementation"
```

#### 1.4 推送到远程仓库
```bash
git branch -M main
git push -u origin main
```

### 2. 在 Vercel 上部署

#### 2.1 创建 Vercel 账户
1. 访问 https://vercel.com
2. 选择 "Sign Up"
3. 选择使用 GitHub / GitLab / Bitbucket 账户登录
4. 授权 Vercel 访问你的代码仓库

#### 2.2 导入项目
1. 在 Vercel 控制台，点击 "New Project"（新项目）
2. 选择你的 Git 账户提供商
3. 搜索并选择 `semiconductor-packaging-workshop` 仓库
4. 点击 "Import"

#### 2.3 配置项目设置
保持默认设置：
- **Framework Preset**：选择 "Other"（其他/无框架）
- **Build Command**：留空（这是静态项目，无需构建）
- **Output Directory**：留空（整个项目根目录就是输出）
- **Environment Variables**：无需设置

#### 2.4 点击部署
1. 点击 "Deploy" 按钮
2. Vercel 将自动构建和部署项目
3. 等待部署完成（通常 30 秒内完成）

#### 2.5 获取部署 URL
部署完成后，Vercel 将为你提供一个唯一的 URL：
```
https://semiconductor-packaging-workshop.vercel.app
```

### 3. 自定义域名（可选）

#### 3.1 购买域名
从 Namecheap、GoDaddy 或其他域名注册商购买域名

#### 3.2 在 Vercel 中配置域名
1. 打开项目设置（Project Settings）
2. 选择 "Domains" 标签
3. 点击 "Add" 添加自定义域名
4. 输入你的域名（例如 `semiconductor-workshop.com`）
5. 按照说明配置 DNS 记录

#### 3.3 DNS 配置
Vercel 将提供 DNS 记录信息。根据你的域名注册商的指示，更新以下 DNS 记录：
- CNAME 记录指向 `cname.vercel.com`
- 或 A 记录指向 Vercel 的 IP 地址

### 4. 验证部署

#### 4.1 检查网站是否正常工作
- 访问部署 URL
- 检查所有页面是否可访问
- 测试本地存储和学习进度功能
- 在手机上测试响应式设计

#### 4.2 检查 PWA 功能
1. 在 Chrome DevTools 中打开应用程序（Application）标签
2. 检查 "Service Workers" 是否已注册
3. 检查 "Manifest" 是否加载正确
4. 验证离线功能

#### 4.3 检查性能
1. 使用 Lighthouse 审计网站性能
   - 打开 Chrome DevTools
   - 选择 "Lighthouse" 标签
   - 运行审计
2. 目标分数：
   - 性能 (Performance) > 90
   - 易访问性 (Accessibility) > 95
   - 最佳实践 (Best Practices) > 95
   - SEO > 95

### 5. 持续部署和更新

#### 5.1 自动部署
每次推送到 `main` 分支时，Vercel 将自动部署新版本：
```bash
# 在本地进行更改
git add .
git commit -m "Update: 添加新的概念或修复"
git push origin main
```

#### 5.2 查看部署历史
在 Vercel 控制台的 "Deployments" 选项卡中查看所有部署历史

#### 5.3 回滚部署
如果新部署出现问题，可以在 "Deployments" 中点击之前的部署并选择 "Promote to Production"

### 6. 监控和分析

#### 6.1 设置分析
1. 在 Vercel 项目设置中启用 Web Analytics
2. 跟踪用户数、页面浏览量、加载时间等

#### 6.2 监控错误
1. 在 Vercel 控制台中设置错误通知
2. 配置 Slack 或电子邮件警报

### 7. 性能优化

#### 7.1 缓存策略
`vercel.json` 已配置了优化的缓存头：
- 静态资源（CSS、JS、图片）：永久缓存
- HTML 文件：时间较短的缓存
- 其他文件：默认缓存

#### 7.2 压缩
Vercel 自动启用 Gzip 压缩

#### 7.3 CDN
所有资源通过 Vercel 的全球 CDN 分发

## 生成 PWA 图标

### 安装依赖
```bash
# 安装 Pillow 库（Python）
pip install Pillow
```

### 生成图标
```bash
# 在项目根目录运行
python icon-generator.py
```

这将生成 `icon-192.png` 和 `icon-512.png` 文件。

## 验证项目完整性

在部署前运行验证脚本：
```bash
# 需要 Node.js
node validate-data.js
```

此脚本检查：
- WordRoots 数据完整性
- siteConfig 配置
- HTML 文件结构
- Manifest 有效性
- CSS 文件完整性

## 故障排除

### 问题：页面加载缓慢

**解决方案**：
1. 检查浏览器缓存是否启用
2. 清除浏览器缓存并重新加载
3. 切换到不同的网络连接
4. 在 Chrome DevTools 中检查网络选项卡

### 问题：Service Worker 未注册

**解决方案**：
1. 确保网站使用 HTTPS（Vercel 自动提供）
2. 检查浏览器控制台中的错误
3. 在 DevTools 的 "Application" > "Service Workers" 中检查状态

### 问题：学习进度未保存

**解决方案**：
1. 检查浏览器是否启用了 LocalStorage
2. 在 DevTools 的 "Application" > "Local Storage" 中检查数据
3. 检查浏览器的隐私设置

### 问题：离线功能不工作

**解决方案**：
1. 确保 Service Worker 已启用（DevTools > Application > Service Workers）
2. 等待 Service Worker 完全加载（通常 1-2 秒）
3. 尝试在新标签页中访问网站

## 扩展和自定义

### 添加新概念
编辑 `js/wordData.js` 并添加新对象到 `WordRoots` 数组

### 更改主题颜色
编辑 `css/minimal.css` 中的 CSS 变量，特别是 `--color-accent`

### 修改站点配置
编辑 `js/siteConfig.js` 来改变站点名称、英雄文本等

### 本地开发
```bash
# 使用 Python 本地测试
python -m http.server 8000

# 或使用 Node.js
npx http-server

# 或使用 VS Code Live Server 扩展
```

## 备份和版本管理

### 本地备份
```bash
# 创建项目备份
git bundle create backup.bundle --all
```

### 定期提交
保持定期的 Git 提交记录以便追踪历史变化

## 安全注意事项

1. **不存储敏感信息**：项目中不存储密钥或密码
2. **使用 HTTPS**：Vercel 自动提供 HTTPS
3. **内容安全策略**：考虑添加 CSP 头以增强安全性
4. **定期审计**：定期检查依赖项和代码安全性

## 支持和反馈

如需帮助，请：
1. 检查 [Vercel 文档](https://vercel.com/docs)
2. 查看项目 README.md
3. 提交 GitHub Issues

## 高级部署选项

### 部署到其他平台

#### Netlify
```bash
# 推送到 GitHub 后
# 访问 https://netlify.com
# 选择 "New site from Git"
# 连接你的仓库
# 保持默认构建设置
# 部署
```

#### GitHub Pages
```bash
# 在项目根目录创建 docs 文件夹
# 复制所有文件到 docs/
# 在 GitHub 设置中启用 GitHub Pages
# 选择 docs/ 文件夹作为源
```

## 许可证

MIT License - 详见 LICENSE 文件

---

**最后更新**：2024-01-15
