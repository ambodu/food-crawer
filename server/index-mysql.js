/**
 * 美食探店API服务 - MySQL版本
 * 使用MySQL数据库替代JSON文件
 */

const express = require('express');
const cors = require('cors');
const path = require('path');

// 导入数据访问层
const db = require('./db/connection');
const videosDAO = require('./db/videos');
const bloggersDAO = require('./db/bloggers');
const filtersDAO = require('./db/filters');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 静态文件服务 - 提供图片访问
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// 工具函数：计算距离(km)
function calculateDistance(lat1, lng1, lat2, lng2) {
  if (!lat1 || !lng1 || !lat2 || !lng2) return null;
  const R = 6371; // 地球半径(km)
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10; // 保留1位小数
}

/**
 * API 1: 获取帖子列表
 * GET /api/posts
 */
app.get('/api/posts', async (req, res) => {
  try {
    const {
      blogger_id,
      city,
      category,
      sort = 'latest',
      lat,
      lng,
      page = 1,
      limit = 20
    } = req.query;

    // 构建查询选项
    const options = {
      sort,
      page: parseInt(page),
      limit: parseInt(limit)
    };

    if (blogger_id) {
      // 从blogger_id提取uid
      const uid = blogger_id.startsWith('blogger_') ? blogger_id.substring(8) : blogger_id;
      // 查询blogger的数据库ID
      const blogger = await db.queryOne('SELECT id FROM bloggers WHERE uid = ?', [uid]);
      if (blogger) {
        options.bloggerId = blogger.id;
      }
    }

    if (lat && lng) {
      options.userLat = parseFloat(lat);
      options.userLng = parseFloat(lng);
    }

    // 查询数据
    const result = await videosDAO.getVideos(options);

    // 计算距离
    if (lat && lng) {
      result.posts.forEach(post => {
        if (post.shop && post.shop.latitude && post.shop.longitude) {
          post.distance = calculateDistance(
            parseFloat(lat),
            parseFloat(lng),
            post.shop.latitude,
            post.shop.longitude
          );
        }
      });
    }

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('获取帖子列表失败:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * API 2: 获取帖子详情
 * GET /api/posts/:id
 */
app.get('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await videosDAO.getVideoById(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        error: '帖子不存在'
      });
    }

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('获取帖子详情失败:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * API 3: 获取UP主列表
 * GET /api/bloggers
 */
app.get('/api/bloggers', async (req, res) => {
  try {
    const {
      search,
      page = 1,
      limit = 20
    } = req.query;

    const options = {
      search,
      page: parseInt(page),
      limit: parseInt(limit)
    };

    const result = await bloggersDAO.getBloggers(options);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('获取UP主列表失败:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * API 4: 获取UP主详情及其帖子
 * GET /api/bloggers/:id
 */
app.get('/api/bloggers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await bloggersDAO.getBloggerById(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        error: 'UP主不存在'
      });
    }

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('获取UP主详情失败:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * API 5: 获取筛选选项（城市、分类列表）
 * GET /api/filters
 */
app.get('/api/filters', async (req, res) => {
  try {
    const result = await filtersDAO.getFilters();

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error('获取筛选选项失败:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 健康检查
app.get('/api/health', async (req, res) => {
  try {
    const dbOk = await db.testConnection();
    res.json({
      status: dbOk ? 'ok' : 'degraded',
      database: dbOk ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      database: 'error',
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// 启动服务
async function startServer() {
  try {
    // 测试数据库连接
    await db.testConnection();

    app.listen(PORT, () => {
      console.log(`🚀 美食探店API服务已启动: http://localhost:${PORT}`);
      console.log(`
可用接口:
  GET /api/posts          - 获取帖子列表
  GET /api/posts/:id      - 获取帖子详情
  GET /api/bloggers       - 获取UP主列表
  GET /api/bloggers/:id   - 获取UP主详情
  GET /api/filters        - 获取筛选选项
  GET /api/health         - 健康检查

静态资源:
  /images/covers/         - 视频封面
  /images/avatars/        - UP主头像
      `);
    });

  } catch (error) {
    console.error('启动失败:', error);
    process.exit(1);
  }
}

// 优雅关闭
process.on('SIGINT', async () => {
  console.log('\n正在关闭服务...');
  await db.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n正在关闭服务...');
  await db.close();
  process.exit(0);
});

// 启动
startServer();
