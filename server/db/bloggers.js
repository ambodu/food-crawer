/**
 * 数据访问层 - Bloggers
 */

const db = require('./connection');

/**
 * 获取博主列表
 */
async function getBloggers(options = {}) {
  const {
    search,
    page = 1,
    limit = 20
  } = options;

  let sql = `
    SELECT
      b.id,
      b.uid,
      b.name,
      COALESCE(b.avatar_local, b.avatar_url) as avatar,
      b.fans_count as bilibili_fans,
      b.video_count,
      b.is_pinned,
      b.is_blocked
    FROM bloggers b
    WHERE b.is_blocked = 0
  `;

  const params = [];

  // 搜索
  if (search) {
    sql += ' AND b.name LIKE ?';
    params.push(`%${search}%`);
  }

  // 排序：置顶优先，然后按粉丝数
  sql += ' ORDER BY b.is_pinned DESC, b.fans_count DESC';

  // 分页
  const offset = (page - 1) * limit;
  sql += ' LIMIT ? OFFSET ?';
  params.push(limit, offset);

  // 执行查询
  const rows = await db.query(sql, params);

  // 获取总数
  let countSql = 'SELECT COUNT(*) as total FROM bloggers WHERE is_blocked = 0';
  const countParams = [];

  if (search) {
    countSql += ' AND name LIKE ?';
    countParams.push(`%${search}%`);
  }

  const [countRow] = await db.query(countSql, countParams);
  const total = countRow.total;

  // 格式化结果
  const bloggers = rows.map(row => ({
    id: `blogger_${row.uid}`,
    name: row.name,
    avatar: row.avatar,
    bilibili_uid: row.uid,
    bilibili_fans: row.fans_count || 0,
    video_count: row.video_count || 0,
    is_pinned: Boolean(row.is_pinned),
    is_blocked: Boolean(row.is_blocked)
  }));

  return {
    bloggers,
    total,
    page: parseInt(page),
    limit: parseInt(limit),
    total_pages: Math.ceil(total / limit)
  };
}

/**
 * 获取博主详情及其视频
 */
async function getBloggerById(id) {
  // 支持两种ID格式: blogger_12345 或 12345
  const uid = id.startsWith('blogger_') ? id.substring(8) : id;

  // 获取博主信息
  const bloggerSql = `
    SELECT
      b.id,
      b.uid,
      b.name,
      COALESCE(b.avatar_local, b.avatar_url) as avatar,
      b.fans_count as bilibili_fans,
      b.video_count,
      b.description
    FROM bloggers b
    WHERE b.uid = ?
  `;

  const blogger = await db.queryOne(bloggerSql, [uid]);

  if (!blogger) return null;

  // 获取该博主的所有视频
  const videosSql = `
    SELECT
      v.id,
      v.bvid,
      v.title,
      COALESCE(v.cover_local, v.cover_url) as cover_image,
      v.video_url,
      v.duration,
      v.publish_date,
      v.play_count as views,
      v.comment_count as comments,
      v.like_count as likes,
      s.id as shop_id,
      s.name as shop_name,
      s.price_per_person,
      ci.name as city_name
    FROM videos v
    LEFT JOIN shops s ON v.shop_id = s.id
    LEFT JOIN cities ci ON s.city_id = ci.id
    WHERE v.blogger_id = ?
    ORDER BY v.publish_date DESC
  `;

  const videoRows = await db.query(videosSql, [blogger.id]);

  // 格式化结果
  const posts = videoRows.map(row => ({
    id: `post_${row.bvid}`,
    bv_id: row.bvid,
    title: row.title,
    cover_image: row.cover_image,
    video_url: row.video_url,
    duration: row.duration,
    publish_date: row.publish_date,
    views: row.views || 0,
    comments: row.comments || 0,
    likes: row.likes || 0,
    shop: row.shop_id ? {
      id: `shop_${row.shop_id}`,
      name: row.shop_name,
      price_per_person: row.price_per_person,
      city: row.city_name
    } : null
  }));

  return {
    blogger: {
      id: `blogger_${blogger.uid}`,
      name: blogger.name,
      avatar: blogger.avatar,
      bilibili_uid: blogger.uid,
      bilibili_fans: blogger.bilibili_fans || 0,
      video_count: blogger.video_count || 0,
      description: blogger.description
    },
    posts,
    post_count: posts.length
  };
}

module.exports = {
  getBloggers,
  getBloggerById
};
