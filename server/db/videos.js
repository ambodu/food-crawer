/**
 * 数据访问层 - Videos
 */

const db = require('./connection');

/**
 * 获取视频列表
 */
async function getVideos(options = {}) {
  const {
    bloggerId,
    shopId,
    cityId,
    categoryId,
    sort = 'latest',
    page = 1,
    limit = 20,
    userLat,
    userLng
  } = options;

  let sql = `
    SELECT
      v.id,
      v.bvid,
      v.title,
      v.description,
      COALESCE(v.cover_local, v.cover_url) as cover_image,
      v.video_url,
      v.duration,
      v.publish_date,
      v.play_count as views,
      v.comment_count as comments,
      v.like_count as likes,
      v.share_count as shares,
      b.id as blogger_id,
      b.name as blogger_name,
      b.uid as blogger_uid,
      COALESCE(b.avatar_local, b.avatar_url) as blogger_avatar,
      s.id as shop_id,
      s.name as shop_name,
      s.price_per_person,
      c.name as category_name,
      ci.name as city_name,
      s.address,
      s.latitude,
      s.longitude
    FROM videos v
    INNER JOIN bloggers b ON v.blogger_id = b.id
    LEFT JOIN shops s ON v.shop_id = s.id
    LEFT JOIN categories c ON s.category_id = c.id
    LEFT JOIN cities ci ON s.city_id = ci.id
    WHERE 1=1
  `;

  const params = [];

  // 筛选条件
  if (bloggerId) {
    sql += ' AND b.id = ?';
    params.push(bloggerId);
  }

  if (shopId) {
    sql += ' AND s.id = ?';
    params.push(shopId);
  }

  if (cityId) {
    sql += ' AND s.city_id = ?';
    params.push(cityId);
  }

  if (categoryId) {
    sql += ' AND s.category_id = ?';
    params.push(categoryId);
  }

  // 排序
  switch (sort) {
    case 'popular':
      sql += ' ORDER BY v.play_count DESC';
      break;
    case 'nearby':
      // TODO: 附近排序需要计算距离
      sql += ' ORDER BY v.publish_date DESC';
      break;
    case 'latest':
    default:
      sql += ' ORDER BY v.publish_date DESC';
      break;
  }

  // 分页
  const offset = (page - 1) * limit;
  sql += ' LIMIT ? OFFSET ?';
  params.push(limit, offset);

  // 执行查询
  const rows = await db.query(sql, params);

  // 获取总数
  let countSql = 'SELECT COUNT(*) as total FROM videos v WHERE 1=1';
  const countParams = [];

  if (bloggerId) {
    countSql += ' AND v.blogger_id = (SELECT id FROM bloggers WHERE id = ?)';
    countParams.push(bloggerId);
  }

  if (shopId) {
    countSql += ' AND v.shop_id = ?';
    countParams.push(shopId);
  }

  const [countRow] = await db.query(countSql, countParams);
  const total = countRow.total;

  // 格式化结果
  const posts = rows.map(row => ({
    id: `post_${row.bvid}`,
    bv_id: row.bvid,
    title: row.title,
    description: row.description,
    cover_image: row.cover_image,
    video_url: row.video_url,
    duration: row.duration,
    publish_date: row.publish_date,
    views: row.views || 0,
    comments: row.comments || 0,
    likes: row.likes || 0,
    shares: row.shares || 0,
    blogger: row.blogger_id ? {
      id: `blogger_${row.blogger_uid}`,
      name: row.blogger_name,
      avatar: row.blogger_avatar
    } : null,
    shop: row.shop_id ? {
      id: `shop_${row.shop_id}`,
      name: row.shop_name,
      price_per_person: row.price_per_person,
      city: row.city_name,
      category: row.category_name,
      address: row.address,
      latitude: row.latitude,
      longitude: row.longitude
    } : null,
    distance: null // TODO: 计算距离
  }));

  return {
    posts,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    total_pages: Math.ceil(total / limit)
  };
}

/**
 * 获取视频详情
 */
async function getVideoById(id) {
  // 支持两种ID格式: post_BV1xx 或 BV1xx
  const bvid = id.startsWith('post_') ? id.substring(5) : id;

  const sql = `
    SELECT
      v.id,
      v.bvid,
      v.title,
      v.description,
      COALESCE(v.cover_local, v.cover_url) as cover_image,
      v.video_url,
      v.duration,
      v.publish_date,
      v.play_count as views,
      v.comment_count as comments,
      v.like_count as likes,
      v.share_count as shares,
      b.id as blogger_id,
      b.name as blogger_name,
      b.uid as blogger_uid,
      COALESCE(b.avatar_local, b.avatar_url) as blogger_avatar,
      s.id as shop_id,
      s.name as shop_name,
      s.price_per_person,
      s.address,
      s.phone,
      s.latitude,
      s.longitude,
      s.dianping_url,
      c.name as category_name,
      ci.name as city_name
    FROM videos v
    INNER JOIN bloggers b ON v.blogger_id = b.id
    LEFT JOIN shops s ON v.shop_id = s.id
    LEFT JOIN categories c ON s.category_id = c.id
    LEFT JOIN cities ci ON s.city_id = ci.id
    WHERE v.bvid = ?
  `;

  const row = await db.queryOne(sql, [bvid]);

  if (!row) return null;

  return {
    post: {
      id: `post_${row.bvid}`,
      bv_id: row.bvid,
      title: row.title,
      description: row.description,
      cover_image: row.cover_image,
      video_url: row.video_url,
      duration: row.duration,
      publish_date: row.publish_date,
      views: row.views || 0,
      comments: row.comments || 0,
      likes: row.likes || 0,
      shares: row.shares || 0
    },
    blogger: {
      id: `blogger_${row.blogger_uid}`,
      name: row.blogger_name,
      avatar: row.blogger_avatar,
      bilibili_uid: row.blogger_uid
    },
    shop: row.shop_id ? {
      id: `shop_${row.shop_id}`,
      name: row.shop_name,
      price_per_person: row.price_per_person,
      city: row.city_name,
      category: row.category_name,
      address: row.address,
      phone: row.phone,
      latitude: row.latitude,
      longitude: row.longitude,
      dianping_url: row.dianping_url
    } : null
  };
}

module.exports = {
  getVideos,
  getVideoById
};
