# 快速开始指南

## 5分钟快速上手

### 第一步：安装HBuilderX

1. 访问 https://www.dcloud.io/hbuilderx.html
2. 下载并安装HBuilderX编辑器
3. 启动HBuilderX

### 第二步：导入项目

1. 打开HBuilderX
2. 点击菜单：文件 -> 导入 -> 从本地目录导入
3. 选择 `uniapp-food-explorer` 文件夹
4. 点击"选择"完成导入

### 第三步：运行项目

#### 运行到H5（最简单）
1. 点击工具栏的"运行"按钮
2. 选择"运行到浏览器" -> "Chrome"
3. 浏览器会自动打开项目

#### 运行到微信小程序
1. 下载并安装微信开发者工具
2. 在HBuilderX中点击"运行" -> "运行到小程序模拟器" -> "微信开发者工具"
3. 首次运行需要配置微信开发者工具路径
4. 微信开发者工具会自动打开项目

### 第四步：查看效果

项目运行后，你会看到：
- 🏠 首页：展示热门城市和菜系
- 🏙️ 城市：8个热门城市列表
- 🍽️ 菜系：8种菜系分类
- 👨‍🍳 博主：5位美食博主

### 第五步：修改内容

#### 修改首页标题
打开 `pages/index/index.vue`，找到：
```vue
<text class="banner-title">🍜 食在中国</text>
```
修改为你想要的标题，保存后自动刷新。

#### 修改主题颜色
打开 `static/css/common.css`，找到：
```css
.text-primary {
  color: #FF6B6B;
}
```
修改颜色值，保存后自动刷新。

## 常见问题

### Q: 运行后页面空白？
A: 检查控制台是否有错误，确保所有文件都已正确导入。

### Q: 如何添加新页面？
A:
1. 在 `pages/` 目录创建新文件夹
2. 在 `pages.json` 中添加页面配置
3. 重新运行项目

### Q: 如何修改Mock数据？
A: 打开 `api/mock.js`，修改数据后保存即可。

## 下一步

- 📖 阅读 [README.md](./README.md) 了解项目详情
- 🛠️ 阅读 [DEVELOPMENT.md](./DEVELOPMENT.md) 学习开发技巧
- 🚀 阅读 [DEPLOYMENT.md](./DEPLOYMENT.md) 了解部署方法

## 需要帮助？

- 查看项目文档
- 查看uniapp官方文档：https://uniapp.dcloud.net.cn/
- 提交Issue反馈问题

---

祝你开发愉快！🎉
