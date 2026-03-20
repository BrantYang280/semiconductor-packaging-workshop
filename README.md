# 半导体封测工艺学习工坊

## 项目简介

这是一个专业的半导体封装和测试工艺学习平台，旨在帮助工程师系统学习现代集成电路制造的后工艺环节。

### 主要特性

- **30个核心概念**：涵盖BGA、QFP、打线、Flip Chip等主流封装工艺
- **多种学习模式**：
  - 📚 **渐进式学习**：逐个深入理解每个概念
  - 🎯 **闪卡记忆**：3D翻转卡片快速复习
  - 📖 **索引浏览**：完整的概念网格及搜索功能
  - 📊 **进度追踪**：记录学习成果和学习统计
- **完整的知识体系**：每个概念包含详细解析、工程实践案例和测验
- **离线访问**：支持PWA和Service Worker离线使用
- **响应式设计**：完美适配桌面、平板和手机

## 技术栈

- **前端框架**：纯HTML5 + CSS3 + Vanilla JavaScript
- **设计系统**：极简设计，使用CSS自定义属性主题化
- **状态管理**：LocalStorage用于进度持久化
- **PWA支持**：Manifest + Service Worker
- **部署平台**：Vercel

## 项目结构

```
semiconductor-packaging-workshop/
├── index.html              # 首页 - 介绍和统计
├── learn.html              # 学习页 - 渐进式学习
├── flashcard.html          # 闪卡页 - 3D翻转复习
├── roots.html              # 索引页 - 概念网格和搜索
├── progress.html           # 进度页 - 统计和追踪
├── root-detail.html        # 详情页 - 完整概念详情
├── css/
│   └── minimal.css         # 响应式样式表
├── js/
│   ├── wordData.js         # 30个概念的完整数据
│   ├── siteConfig.js       # 站点配置和元数据
│   └── storage.js          # LocalStorage管理
├── manifest.json           # PWA清单
├── sw.js                   # Service Worker
├── sitemap.xml             # SEO站点地图
└── robots.txt              # SEO爬虫指令
```

## 30个核心概念

| ID | 概念 | 分类 | 描述 |
|----|------|------|------|
| 1 | BGA | 封装形式 | 球栅阵列封装，现代IC的标准封装方式 |
| 2 | QFP | 封装形式 | 四方扁平封装，实装密度高但脚数有限 |
| 3 | 焊球 | 互连件 | BGA焊点的关键组成，采购和质量的重点 |
| 4 | 打线 | 互连工艺 | 金属丝连接芯片与基板的传统工艺 |
| 5 | Flip Chip | 互连工艺 | 芯片直接倒装焊接，高密度高性能 |
| 6 | 球间距 | 设计参数 | BGA焊球间的距离，决定实装密度 |
| 7 | 踏垫 | 基板结构 | PCB上的铜垫，用于焊接 |
| 8 | 基板 | 承载结构 | 支撑芯片和互连的平台 |
| 9 | 重流焊接 | 焊接工艺 | 使用焊膏和加热完成焊接的工艺 |
| 10 | SAC305 | 焊料 | 无铅焊料合金，SnAgCu成分 |
| ... | ... | ... | ... |
| 30 | 供应链管理 | 管理 | IC后工艺的采购和物流管理 |

## 使用说明

### 安装和本地运行

1. **克隆或下载项目**：
```bash
git clone <repository-url>
cd semiconductor-packaging-workshop
```

2. **本地测试**（使用Python简单服务器）：
```bash
# Python 3
python -m http.server 8000

# 或 Python 2
python -m SimpleHTTPServer 8000
```

然后访问 `http://localhost:8000`

3. **使用Live Server**（VS Code扩展）：
   - 安装Live Server扩展
   - 右键点击index.html，选择"Open with Live Server"

### 学习流程

1. **首页**：了解平台功能和学习进度统计
2. **学习页**：按顺序深入学习每个概念
3. **闪卡页**：使用3D闪卡快速复习已学概念
4. **索引页**：浏览所有概念，按分类和搜索筛选
5. **进度页**：查看学习统计和已掌握的概念
6. **详情页**：阅读完整的概念信息和案例

## 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| 左箭头 | 上一个概念 |
| 右箭头 | 下一个概念 |
| 空格 | 翻转闪卡 |

## 数据格式

每个概念包含以下字段：

```javascript
{
  id: 1,
  root: "BGA",
  origin: "封装形式",
  meaning: "球栅阵列，是现代IC的标准封装方式",
  description: "详细的技术解析...",
  examples: [
    {
      word: "例子",
      meaning: "定义",
      breakdown: "拆解",
      explanation: "解释"
    }
  ],
  quiz: {
    question: "问题",
    options: ["选项1", "选项2", "选项3", "选项4"],
    correctAnswer: 0
  }
}
```

## 部署

### 部署到Vercel

1. **连接GitHub仓库**：
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **在Vercel上创建新项目**：
   - 访问 https://vercel.com
   - 选择"Import Project"
   - 选择GitHub仓库
   - 保持默认设置（框架：无框架、根目录：./）
   - 点击"Deploy"

3. **自定义域名**（可选）：
   - 在Vercel项目设置中添加自定义域名

### 环境变量

此项目不需要环境变量配置。

## 浏览器支持

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- 移动浏览器（iOS Safari, Chrome Android）

## 性能指标

- **首屏加载**：< 1秒
- **交互响应**：< 100ms
- **Lighthouse评分**：90+
- **包体积**：< 500KB

## 离线使用

本应用支持完整的离线使用：
1. 首次访问时自动缓存所有资源
2. 连接丢失时自动使用本地缓存
3. 学习进度自动保存到设备本地

## 数据隐私

- 所有学习数据存储在本地浏览器（LocalStorage）
- 不向任何外部服务器发送个人数据
- 不使用第三方追踪脚本
- 完全隐私和数据安全

## 参考标准

- **IPC-A-610**：电子器件焊接
- **IPC-9701**：BGA组件可靠性
- **JEDEC JESD22**：微电子器件测试
- **MIL-STD-883**：军工标准

## 许可证

MIT License - 可自由使用和修改

## 贡献

欢迎提交Issue和Pull Request改进本项目。

## 联系方式

如有问题或建议，请通过以下方式联系：
- 提交GitHub Issues
- 发送邮件至 support@example.com

## 更新日志

### v1.0.0 (2024-01-15)
- 🎉 首次发布
- 30个半导体封测概念完整库
- 4种学习模式
- PWA离线支持
- 响应式设计优化

---

最后更新：2024-01-15
