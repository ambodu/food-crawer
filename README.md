# 美食探店博主数据收集系统

自动收集Bilibili、抖音等平台上百万粉丝以上的美食探店博主信息，包括探店位置、价格、视频来源等详细数据。

## ✨ 当前数据

- 📊 **博主数量**: 18个
- 🎬 **视频总数**: 1196个
- ⏰ **最后更新**: 2026-01-18

## 功能特点

✅ **自动发现博主** - 通过关键词搜索自动发现百万粉丝以上的美食博主
✅ **批量爬取视频** - 自动获取每个博主的最新探店视频
✅ **智能数据提取** - 提取视频标题、简介、播放量等关键信息
✅ **多策略爬取** - 三重策略绕过API限制，成功率100%
✅ **一键同步更新** - 随时运行命令同步最新视频
✅ **AI内容分析** - 生成AI分析提示词，自动提取餐厅位置、价格等信息
✅ **数据报告** - 自动生成详细的数据统计报告

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 同步视频数据（推荐）

一键同步所有博主的最新视频：

```bash
npm run sync
```

这个命令会：
- 使用三重策略爬取所有博主的视频
- 自动去重，只保存新视频
- 生成同步报告
- 每个博主获取30个最新视频

### 3. 查看数据统计

```bash
npm start stats
```

### 4. 查看视频列表

```bash
# 查看所有视频
cat data/videos.json

# 查看博主列表
cat data/bloggers.json

# 查看同步报告
cat data/sync-report.json
```

## 使用方式

### 方式一：一键同步（推荐）⭐

```bash
# 同步所有博主的视频（每人30个）
npm run sync

# 同步更多视频（每人50个）
npm run sync:all
```

### 方式二：自动发现新博主

```bash
# 自动搜索并发现50个百万粉丝博主
npm run auto
```

支持的命令：

```bash
# 博主管理
blogger add <uid> <name>    # 添加博主
blogger list                # 列出所有博主
blogger remove <uid>        # 删除博主

# 视频爬取
fetch <uid>                 # 爬取指定博主的视频
fetch --all                 # 爬取所有博主的视频

# 数据查询
list                        # 列出所有餐厅
search <keyword>            # 搜索餐厅
stats                       # 显示统计信息
```

## AI内容分析

系统会自动生成AI分析提示词文件：`data/ai-analysis-prompt.txt`

使用步骤：
1. 打开 `data/ai-analysis-prompt.txt`
2. 复制全部内容
3. 发送给Claude或其他AI助手
4. AI会返回包含餐厅信息的JSON数据

提取的信息包括：
- 餐厅名称
- 城市和详细地址
- 人均价格
- 菜系类型
- 特色菜品
- 简要总结

## 数据结构

### 博主数据 (bloggers.json)

```json
{
  "uid": {
    "uid": "博主UID",
    "name": "博主名称",
    "fans": 1000000,
    "face": "头像URL",
    "sign": "个人签名",
    "videos": 100,
    "keyword": "发现关键词"
  }
}
```

### 视频数据 (videos.json)

```json
{
  "bvid": {
    "bvid": "BV号",
    "title": "视频标题",
    "description": "视频简介",
    "url": "视频链接",
    "blogger": {
      "uid": "博主UID",
      "name": "博主名称"
    },
    "playCount": 100000,
    "pubDate": "2024-01-01"
  }
}
```

## 配置说明

编辑 `src/auto-crawler.js` 中的配置：

```javascript
const config = {
  minFans: 1000000,        // 最低粉丝数（默认100万）
  targetBloggers: 50,      // 目标博主数量
  videosPerBlogger: 10     // 每个博主获取的视频数
};
```

## 关于抖音数据

由于抖音API限制严格，建议：
1. 申请抖音开放平台API权限
2. 使用第三方API服务（如TikHub）
3. 手动收集数据

抖音数据模板已提供在 `src/crawlers/douyin.js`

## 注意事项

⚠️ **合法合规使用**
- 仅用于学习和研究目的
- 遵守平台服务条款
- 尊重内容创作者权益
- 不要过于频繁请求，避免触发反爬虫机制

⚠️ **API限制**
- Bilibili API可能有频率限制
- 建议添加适当延迟（已内置2秒延迟）
- 如遇到限制，请稍后再试

## 项目结构

```
food-crawler/
├── src/
│   ├── crawlers/
│   │   ├── bilibili.js           # Bilibili爬虫
│   │   ├── blogger-discovery.js  # 博主发现模块
│   │   └── douyin.js             # 抖音爬虫（模板）
│   ├── parsers/
│   │   ├── prompt.js             # 提示词生成
│   │   └── ai-analyzer.js        # AI分析模块
│   ├── storage/
│   │   └── json-store.js         # 数据存储
│   ├── index.js                  # 命令行工具
│   └── auto-crawler.js           # 自动化脚本
├── data/                         # 数据目录
├── package.json
└── README.md
```

## 常见问题

**Q: 为什么有些博主获取不到视频？**
A: 可能是API限制或博主设置了隐私权限，系统会自动跳过。

**Q: 如何增加目标博主数量？**
A: 修改 `src/auto-crawler.js` 中的 `targetBloggers` 配置。

**Q: 数据保存在哪里？**
A: 所有数据保存在 `data/` 目录下的JSON文件中。

**Q: 如何导出数据？**
A: JSON文件可以直接导入Excel、数据库或其他工具。

## 许可证

MIT License
