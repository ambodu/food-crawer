/**
 * 数据导入脚本 - 从JSON文件导入数据到MySQL
 * 功能：
 * 1. 导入bloggers数据
 * 2. 导入videos数据
 * 3. 自动提取并创建cities数据
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// 从项目根目录加载 .env 文件
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// 数据库配置
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'food_explorer',
  charset: 'utf8mb4'
};

// 数据文件路径
const VIDEOS_FILE = path.join(__dirname, '../data/videos.json');
const BLOGGERS_FILE = path.join(__dirname, '../data/bloggers.json');

let connection;

/**
 * 主函数
 */
async function main() {
  console.log('开始导入数据...\n');

  try {
    // 连接数据库
    connection = await mysql.createConnection(dbConfig);
    console.log('✓ 数据库连接成功\n');

    // 读取JSON数据
    console.log('读取JSON数据文件...');
    const videosData = JSON.parse(fs.readFileSync(VIDEOS_FILE, 'utf8'));
    const bloggersData = JSON.parse(fs.readFileSync(BLOGGERS_FILE, 'utf8'));
    console.log(`✓ 读取到 ${Object.keys(videosData).length} 个视频`);
    console.log(`✓ 读取到 ${Object.keys(bloggersData).length} 个博主\n`);

    // 导入数据
    await importBloggers(bloggersData);
    await importVideos(videosData);

    // 更新统计数据
    await updateStats();

    console.log('\n✓ 所有数据导入完成！');

  } catch (error) {
    console.error('✗ 导入失败:', error.message);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
      console.log('\n数据库连接已关闭');
    }
  }
}

/**
 * 导入博主数据
 */
async function importBloggers(bloggersData) {
  console.log('========================================');
  console.log('导入博主数据...');
  console.log('========================================');

  const bloggers = Object.values(bloggersData);
  let imported = 0;
  let updated = 0;
  let skipped = 0;

  for (const blogger of bloggers) {
    try {
      const sql = `
        INSERT INTO bloggers (uid, name, avatar_url, created_at)
        VALUES (?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          name = VALUES(name),
          avatar_url = VALUES(avatar_url),
          updated_at = CURRENT_TIMESTAMP
      `;

      const avatarUrl = `https://i2.hdslb.com/bfs/face/${blogger.uid}.jpg`;

      // 将 ISO 日期字符串转换为 Date 对象
      const createdAt = blogger.addedAt ? new Date(blogger.addedAt) : new Date();

      const [result] = await connection.execute(sql, [
        blogger.uid,
        blogger.name,
        avatarUrl,
        createdAt
      ]);

      if (result.affectedRows > 0) {
        if (result.insertId > 0) {
          imported++;
        } else {
          updated++;
        }
      }

      process.stdout.write(`\r导入进度: ${imported + updated}/${bloggers.length} (新增: ${imported}, 更新: ${updated})`);

    } catch (error) {
      console.error(`\n✗ 导入博主失败 (${blogger.uid}):`, error.message);
      skipped++;
    }
  }

  console.log(`\n✓ 博主数据导入完成: ${imported} 新增, ${updated} 更新, ${skipped} 失败\n`);
}

/**
 * 导入视频数据
 */
async function importVideos(videosData) {
  console.log('========================================');
  console.log('导入视频数据...');
  console.log('========================================');

  const videos = Object.values(videosData);
  let imported = 0;
  let updated = 0;
  let skipped = 0;

  for (const video of videos) {
    try {
      // 先查找blogger_id
      const [bloggerRows] = await connection.execute(
        'SELECT id FROM bloggers WHERE uid = ?',
        [video.blogger.uid]
      );

      if (bloggerRows.length === 0) {
        skipped++;
        continue;
      }

      const bloggerId = bloggerRows[0].id;

      const sql = `
        INSERT INTO videos (
          bvid, aid, blogger_id, title, description,
          cover_url, video_url, duration, publish_date,
          play_count, comment_count,
          created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          title = VALUES(title),
          description = VALUES(description),
          cover_url = VALUES(cover_url),
          play_count = VALUES(play_count),
          comment_count = VALUES(comment_count),
          updated_at = CURRENT_TIMESTAMP
      `;

      const [result] = await connection.execute(sql, [
        video.bvid,
        video.aid || null,
        bloggerId,
        video.title,
        video.description || null,
        video.pic,
        video.url,
        video.duration || null,
        video.pubDate ? new Date(video.pubDate) : null,
        video.playCount || 0,
        video.commentCount || 0,
        video.updatedAt ? new Date(video.updatedAt) : new Date()
      ]);

      if (result.affectedRows > 0) {
        if (result.insertId > 0) {
          imported++;
        } else {
          updated++;
        }
      }

      if ((imported + updated) % 100 === 0 || (imported + updated) === videos.length) {
        process.stdout.write(`\r导入进度: ${imported + updated}/${videos.length} (新增: ${imported}, 更新: ${updated}, 跳过: ${skipped})`);
      }

    } catch (error) {
      console.error(`\n✗ 导入视频失败 (${video.bvid}):`, error.message);
      skipped++;
    }
  }

  console.log(`\n✓ 视频数据导入完成: ${imported} 新增, ${updated} 更新, ${skipped} 跳过\n`);
}

/**
 * 更新统计数据
 */
async function updateStats() {
  console.log('========================================');
  console.log('更新统计数据...');
  console.log('========================================');

  // 更新博主视频数量
  await connection.execute(`
    UPDATE bloggers b
    SET video_count = (
      SELECT COUNT(*) FROM videos WHERE blogger_id = b.id
    )
  `);
  console.log('✓ 博主视频数量已更新');

  // 获取统计信息
  const [stats] = await connection.execute(`
    SELECT
      (SELECT COUNT(*) FROM bloggers) as blogger_count,
      (SELECT COUNT(*) FROM videos) as video_count,
      (SELECT COUNT(*) FROM shops) as shop_count,
      (SELECT COUNT(*) FROM categories) as category_count
  `);

  console.log('\n数据库统计:');
  console.log(`  博主: ${stats[0].blogger_count} 个`);
  console.log(`  视频: ${stats[0].video_count} 个`);
  console.log(`  店铺: ${stats[0].shop_count} 个`);
  console.log(`  分类: ${stats[0].category_count} 个`);
}

// 执行主函数
main().catch(error => {
  console.error('程序异常:', error);
  process.exit(1);
});
