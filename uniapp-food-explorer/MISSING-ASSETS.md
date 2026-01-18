# 缺失资源说明

## ⚠️ 需要添加的资源文件

项目已经完成开发，但以下资源文件需要您自行添加：

### 1. TabBar图标 (必需)

需要在 `static/tabbar/` 目录下添加以下8个图标文件：

#### 首页图标
- `home.png` - 首页未选中图标 (建议尺寸: 81x81px)
- `home-active.png` - 首页选中图标 (建议尺寸: 81x81px)

#### 城市图标
- `city.png` - 城市未选中图标 (建议尺寸: 81x81px)
- `city-active.png` - 城市选中图标 (建议尺寸: 81x81px)

#### 菜系图标
- `cuisine.png` - 菜系未选中图标 (建议尺寸: 81x81px)
- `cuisine-active.png` - 菜系选中图标 (建议尺寸: 81x81px)

#### 博主图标
- `blogger.png` - 博主未选中图标 (建议尺寸: 81x81px)
- `blogger-active.png` - 博主选中图标 (建议尺寸: 81x81px)

### 2. 占位图片 (可选)

在 `static/images/` 目录下添加：
- `video-placeholder.png` - 视频占位图 (建议尺寸: 750x400px)
- `logo.png` - 应用Logo (建议尺寸: 200x200px)

## 🎨 图标设计建议

### 颜色规范
- **未选中状态**: 灰色 (#7A7E83)
- **选中状态**: 红色 (#FF6B6B)

### 图标主题
- **首页**: 房子/主页图标
- **城市**: 建筑/地图图标
- **菜系**: 餐具/食物图标
- **博主**: 人物/厨师图标

## 📦 快速解决方案

### 方案1: 使用Emoji作为临时图标
如果暂时没有图标，可以使用文字图标：
1. 创建一个简单的图片，上面写上文字
2. 或者修改 `pages.json`，使用 `text` 属性代替图标

### 方案2: 使用在线图标库
推荐网站：
- iconfont.cn (阿里巴巴图标库)
- flaticon.com
- icons8.com

### 方案3: 临时禁用TabBar
如果想先测试功能，可以临时注释掉 `pages.json` 中的 `tabBar` 配置。

## 🔧 修改方法

### 临时禁用TabBar图标
打开 `pages.json`，找到 `tabBar` 配置，删除或注释掉 `iconPath` 和 `selectedIconPath` 行：

```json
{
  "pagePath": "pages/index/index",
  // "iconPath": "static/tabbar/home.png",
  // "selectedIconPath": "static/tabbar/home-active.png",
  "text": "首页"
}
```

这样TabBar仍然可以工作，只是没有图标显示。

## ✅ 添加图标后

1. 将图标文件放入对应目录
2. 确保文件名与 `pages.json` 中配置的一致
3. 重新运行项目
4. 检查TabBar是否正常显示

## 📝 注意事项

- 图标文件必须是 PNG 格式
- 建议使用透明背景
- 文件大小控制在 50KB 以内
- 确保文件名完全匹配（区分大小写）

---

**提示**: 这是唯一缺失的资源，其他所有代码文件都已完整创建！
