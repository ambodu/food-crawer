/**
 * 数据访问层 - Filters
 */

const db = require('./connection');

/**
 * 获取筛选选项（城市、分类）
 */
async function getFilters() {
  // 获取城市列表
  const citiesSql = `
    SELECT
      c.id,
      c.name,
      c.video_count as count
    FROM cities c
    WHERE c.video_count > 0
    ORDER BY c.video_count DESC
  `;

  const cityRows = await db.query(citiesSql);

  const cities = cityRows.map(row => ({
    id: row.id,
    name: row.name,
    count: row.count || 0
  }));

  // 获取分类列表
  const categoriesSql = `
    SELECT
      c.id,
      c.name,
      c.name_en,
      c.icon,
      c.video_count as count
    FROM categories c
    WHERE c.video_count > 0
    ORDER BY c.sort_order ASC, c.video_count DESC
  `;

  const categoryRows = await db.query(categoriesSql);

  const categories = categoryRows.map(row => ({
    id: row.id,
    name: row.name,
    name_en: row.name_en,
    icon: row.icon,
    count: row.count || 0
  }));

  return {
    cities,
    categories
  };
}

module.exports = {
  getFilters
};
