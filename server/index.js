/**
 * 美食探店API服务
 * 基于"一顿"小程序效果设计
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 导入真实数据（从爬虫采集的数据转换而来）
const mockData = require('./data/real-data');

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
 * 查询参数:
 *   - blogger_id: UP主ID (可选)
 *   - city: 城市 (可选)
 *   - category: 分类/菜系 (可选)
 *   - sort: 排序方式 latest/nearby/popular (默认latest)
 *   - lat: 用户纬度 (用于附近排序)
 *   - lng: 用户经度 (用于附近排序)
 *   - page: 页码 (默认1)
 *   - limit: 每页数量 (默认20)
 */
app.get('/api/posts', (req, res) => {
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

    let posts = [...mockData.posts];

    // 筛选: UP主
    if (blogger_id) {
      posts = posts.filter(p => p.blogger_id === blogger_id);
    }

    // 筛选: 城市
    if (city) {
      posts = posts.filter(p => {
        const shop = mockData.shops.find(s => s.id === p.shop_id);
        return shop && shop.city === city;
      });
    }

    // 筛选: 分类/菜系
    if (category) {
      posts = posts.filter(p => {
        const shop = mockData.shops.find(s => s.id === p.shop_id);
        return shop && shop.category === category;
      });
    }

    // 计算距离
    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);
    posts = posts.map(post => {
      const shop = mockData.shops.find(s => s.id === post.shop_id);
      const blogger = mockData.bloggers.find(b => b.id === post.blogger_id);
      return {
        ...post,
        shop: shop ? {
          id: shop.id,
          name: shop.name,
          city: shop.city,
          price_per_person: shop.price_per_person,
          category: shop.category
        } : null,
        blogger: blogger ? {
          id: blogger.id,
          name: blogger.name,
          avatar: blogger.avatar
        } : null,
        distance: shop ? calculateDistance(userLat, userLng, shop.latitude, shop.longitude) : null
      };
    });

    // 排序
    switch (sort) {
      case 'nearby':
        posts.sort((a, b) => {
          if (a.distance === null) return 1;
          if (b.distance === null) return -1;
          return a.distance - b.distance;
        });
        break;
      case 'popular':
        posts.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        break;
      case 'latest':
      default:
        posts.sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));
        break;
    }

    // 分页
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedPosts = posts.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      data: {
        posts: paginatedPosts,
        total: posts.length,
        page: pageNum,
        limit: limitNum,
        total_pages: Math.ceil(posts.length / limitNum)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * API 2: 获取帖子详情
 * GET /api/posts/:id
 * 返回帖子详情，包含完整的店铺信息和UP主信息
 */
app.get('/api/posts/:id', (req, res) => {
  try {
    const { id } = req.params;
    const post = mockData.posts.find(p => p.id === id);

    if (!post) {
      return res.status(404).json({ success: false, error: '帖子不存在' });
    }

    // 获取关联的店铺和UP主完整信息
    const shop = mockData.shops.find(s => s.id === post.shop_id);
    const blogger = mockData.bloggers.find(b => b.id === post.blogger_id);

    res.json({
      success: true,
      data: {
        post: {
          id: post.id,
          title: post.title,
          cover_image: post.cover_image,
          bv_id: post.bv_id,
          video_url: post.video_url,
          publish_date: post.publish_date,
          likes: post.likes,
          views: post.views,
          shares: post.shares
        },
        blogger: blogger ? {
          id: blogger.id,
          name: blogger.name,
          avatar: blogger.avatar,
          bilibili_uid: blogger.bilibili_uid
        } : null,
        shop: shop || null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * API 3: 获取UP主列表
 * GET /api/bloggers
 * 查询参数:
 *   - search: 搜索关键词 (可选)
 *   - page: 页码 (默认1)
 *   - limit: 每页数量 (默认20)
 */
app.get('/api/bloggers', (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;

    let bloggers = [...mockData.bloggers];

    // 搜索过滤
    if (search) {
      const keyword = search.toLowerCase();
      bloggers = bloggers.filter(b =>
        b.name.toLowerCase().includes(keyword)
      );
    }

    // 按粉丝数排序
    bloggers.sort((a, b) => b.bilibili_fans - a.bilibili_fans);

    // 分页
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedBloggers = bloggers.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      data: {
        bloggers: paginatedBloggers,
        total: bloggers.length,
        page: pageNum,
        limit: limitNum,
        total_pages: Math.ceil(bloggers.length / limitNum)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * API 4: 获取UP主详情及其帖子
 * GET /api/bloggers/:id
 */
app.get('/api/bloggers/:id', (req, res) => {
  try {
    const { id } = req.params;
    const blogger = mockData.bloggers.find(b => b.id === id);

    if (!blogger) {
      return res.status(404).json({ success: false, error: 'UP主不存在' });
    }

    // 获取该UP主的所有帖子
    const posts = mockData.posts
      .filter(p => p.blogger_id === id)
      .map(post => {
        const shop = mockData.shops.find(s => s.id === post.shop_id);
        return {
          ...post,
          shop: shop ? {
            id: shop.id,
            name: shop.name,
            city: shop.city,
            price_per_person: shop.price_per_person
          } : null
        };
      });

    res.json({
      success: true,
      data: {
        blogger,
        posts,
        post_count: posts.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * API 5: 获取筛选选项（城市、分类列表）
 * GET /api/filters
 */
app.get('/api/filters', (req, res) => {
  try {
    // 统计各城市的帖子数量
    const cityCount = {};
    const categoryCount = {};

    mockData.posts.forEach(post => {
      const shop = mockData.shops.find(s => s.id === post.shop_id);
      if (shop) {
        cityCount[shop.city] = (cityCount[shop.city] || 0) + 1;
        categoryCount[shop.category] = (categoryCount[shop.category] || 0) + 1;
      }
    });

    const cities = Object.entries(cityCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    const categories = Object.entries(categoryCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    res.json({
      success: true,
      data: {
        cities,
        categories
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务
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
  `);
});
