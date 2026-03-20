# 快速开始指南

## 3分钟快速上手

### 1️⃣ 本地运行（无需安装任何工具）

#### 使用 Python（推荐）
```bash
cd c:\semiconductor-packaging-workshop
python -m http.server 8000
```

然后在浏览器中打开：`http://localhost:8000`

#### 使用 Node.js
```bash
npx http-server
```

#### 使用 VS Code Live Server
1. 安装 VS Code Live Server 扩展
2. 右键点击 `index.html`
3. 选择 "Open with Live Server"

### 2️⃣ 测试所有功能

| 功能 | URL | 说明 |
|-----|-----|------|
| 首页 | `http://localhost:8000` | 介绍和统计 |
| 学习 | `http://localhost:8000/learn.html` | 逐个学习概念 |
| 闪卡 | `http://localhost:8000/flashcard.html` | 3D翻转复习 |
| 索引 | `http://localhost:8000/roots.html` | 搜索和浏览 |
| 进度 | `http://localhost:8000/progress.html` | 统计和追踪 |

### 3️⃣ 生成 PWA 图标

```bash
# 需要 Python
pip install Pillow
python icon-generator.py
```

### 4️⃣ 验证数据完整性

```bash
# 需要 Node.js
node validate-data.js
```

### 5️⃣ 部署到 Vercel

详见 `DEPLOYMENT.md` 文件

---

## 🎯 核心功能演示

### 学习流程

1. **访问首页** → 了解平台和学习进度
2. **进入学习页** → 开始学习第一个概念 (BGA)
3. **标记为已掌握** → 记录学习进度
4. **使用闪卡** → 快速复习已学概念
5. **查看索引** → 搜索或按分类浏览
6. **检查进度** → 查看学习统计

### 键盘快捷键

| 快捷键 | 功能 | 适用页面 |
|--------|------|---------|
| 🔑 **空格** | 翻转闪卡 | flashcard.html |
| 🔑 **→** | 下一个概念 | learn.html, flashcard.html |
| 🔑 **←** | 上一个概念 | learn.html, flashcard.html |

---

## 📱 测试响应式设计

### Chrome/Edge DevTools
1. 按 `F12` 打开开发者工具
2. 点击 📱 图标进入设备模式
3. 选择不同的设备尺寸进行测试

### 测试断点
- **🖥️ 桌面（>768px）**：完整布局
- **📱 平板（768px-480px）**：优化布局
- **📱 手机（<480px）**：单列布局

---

## 🔧 常见任务

### 修改应用名称和描述

编辑 `js/siteConfig.js`：
```javascript
const siteConfig = {
  mode: "knowledge",
  siteName: "你的应用名称",
  itemName: "你的项目名称",
  ...
};
```

### 修改主题颜色

编辑 `css/minimal.css`，修改 `:root` 部分：
```css
:root {
  --color-accent: #FBBF24;  /* 黄色 -> 改为其他颜色 */
  --color-text: #0F172A;
  ...
}
```

### 添加新概念

编辑 `js/wordData.js`，添加到 `WordRoots` 数组末尾：
```javascript
{
  id: 31,
  root: "新概念名称",
  origin: "分类",
  meaning: "一句话定义",
  description: "详细解析...",
  examples: [
    { word: "例1", meaning: "...", breakdown: "...", explanation: "..." },
    { word: "例2", meaning: "...", breakdown: "...", explanation: "..." },
    { word: "例3", meaning: "...", breakdown: "...", explanation: "..." }
  ],
  quiz: {
    question: "问题",
    options: ["选项1", "选项2", "选项3", "正确答案"],
    correctAnswer: 3
  }
}
```

### 测试离线功能

1. 在 DevTools 的 **Application** 标签中检查 Service Workers
2. 离线模式：设置 → 按钮"Offline" 或在 Network 标签中将"Throttling"设为"Offline"
3. 刷新页面 - 应该仍然可以访问缓存的内容

---

## 🚀 部署到 Vercel（最简单的方式）

```bash
# 1. 提交代码到 GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main

# 2. 访问 https://vercel.com
# 3. 点击 "Import Project"
# 4. 选择你的 GitHub 仓库
# 5. 等待部署完成 (~30 秒)

# 完成！你的网站现在在线了 🎉
```

---

## 🐛 故障排除

### 问题：页面显示空白

**解决方案**：
- 检查浏览器控制台（F12）是否有错误
- 清除浏览器缓存（Ctrl+Shift+Delete）
- 尝试在无痕模式下打开

### 问题：学习进度未保存

**解决方案**：
- 检查浏览器是否启用了 LocalStorage
- DevTools → Application → Local Storage → 检查数据
- 尝试其他浏览器

### 问题：离线功能不工作

**解决方案**：
- 确保 HTTPS 已启用（本地 http 可能不支持）
- 检查 Service Worker 状态（DevTools → Application → Service Workers）
- 等待 Service Worker 激活（通常 1-2 秒）

### 问题：图标生成失败

**解决方案**：
```bash
# 安装依赖
pip install --upgrade Pillow

# 重新运行脚本
python icon-generator.py
```

---

## 📊 数据统计

- **概念总数**：30
- **工程案例**：90+ 个
- **测验题目**：30 道
- **文件数量**：20+
- **代码行数**：5000+
- **预期 Lighthouse 评分**：90+

---

## 🎓 学习资源

- [README.md](./README.md) - 完整项目说明
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 详细部署指南
- [PROJECT_COMPLETION_SUMMARY.md](./PROJECT_COMPLETION_SUMMARY.md) - 项目完成总结
- 原始 SKILL.md - 企业框架参考

---

## 📞 获取帮助

1. 检查相关文档
2. 查看源代码注释
3. 使用浏览器开发者工具调试
4. 提交 GitHub Issue

---

## ✅ 下一步

- [ ] 本地测试所有页面
- [ ] 尝试离线功能
- [ ] 在手机上测试
- [ ] 生成 PWA 图标
- [ ] 验证数据
- [ ] 部署到 Vercel
- [ ] 自定义域名（可选）
- [ ] 监控分析（可选）

---

**祝你使用愉快！** 🚀

任何问题，查阅对应的文档文件即可。
