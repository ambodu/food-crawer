# 食在中国 - 开发指南

## 开发环境配置

### 必需工具
1. HBuilderX (推荐最新版本)
2. 微信开发者工具 (用于小程序调试)
3. Node.js (可选，用于npm包管理)

## 开发流程

### 1. 页面开发
在 `pages/` 目录下创建新页面，需要同时修改 `pages.json` 配置。

### 2. 组件开发
在 `components/` 目录下创建可复用组件。

### 3. API接口
在 `api/index.js` 中添加新的API方法。

### 4. 样式开发
- 全局样式: `static/css/common.css`
- 页面样式: 在各页面的 `<style scoped>` 中编写

## 调试技巧

### 小程序调试
1. 使用 `console.log()` 输出日志
2. 在微信开发者工具中查看Console
3. 使用调试器断点调试

### H5调试
1. 在Chrome浏览器中打开
2. 使用F12开发者工具
3. 查看Network请求

## 常见问题

### Q: 如何添加新页面？
A:
1. 在 `pages/` 目录创建页面文件
2. 在 `pages.json` 中添加页面配置
3. 重新编译运行

### Q: 如何修改主题颜色？
A: 修改 `static/css/common.css` 中的颜色变量

### Q: 如何接入真实API？
A: 修改 `api/index.js` 中的 `MOCK_MODE` 和 `BASE_URL`

## 性能优化建议

1. 图片使用压缩后的格式
2. 列表使用虚拟滚动
3. 避免频繁的setData操作
4. 使用分包加载

## 代码规范

- 使用2空格缩进
- 组件名使用PascalCase
- 方法名使用camelCase
- 常量使用UPPER_CASE
