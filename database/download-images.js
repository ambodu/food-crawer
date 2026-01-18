/**
 * 封面图片下载脚本
 * 功能：
 * 1. 从数据库读取视频列表
 * 2. 下载封面图片到本地
 * 3. 更新数据库中的本地路径
 */

const mysql = require('mysql2/promise');
const https = require('https');
const http = require('http');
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

// 存储配置
const STORAGE_BASE = path.join(__dirname, '../public/images');
const COVERS_DIR = path.join(STORAGE_BASE, 'covers');
const AVATARS_DIR = path.join(STORAGE_BASE, 'avatars');

let connection;
let downloadedCount = 0;
let failedCount = 0;
let skippedCount = 0;

/**
 * 主函数
 */
async function main() {
  console.log('开始下载封面图片...\n');

  try {
    // 创建存储目录
    createDirectories();

    // 连接数据库
    connection = await mysql.createConnection(dbConfig);
    console.log('✓ 数据库连接成功\n');

    // 下载视频封面
    await downloadVideoCovers();

    // 下载博主头像
    await downloadBloggerAvatars();

    console.log('\n========================================');
    console.log('下载完成统计:');
    console.log(`  成功: ${downloadedCount}`);
    console.log(`  失败: ${failedCount}`);
    console.log(`  跳过: ${skippedCount}`);
    console.log('========================================');

  } catch (error) {
    console.error('✗ 下载失败:', error.message);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

/**
 * 创建存储目录
 */
function createDirectories() {
  console.log('创建存储目录...');

  const dirs = [STORAGE_BASE, COVERS_DIR, AVATARS_DIR];

  // 创建按年月分组的目录
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const monthDir = path.join(COVERS_DIR, String(year), month);
  dirs.push(path.join(COVERS_DIR, String(year)));
  dirs.push(monthDir);

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`  创建目录: ${dir}`);
    }
  }

  console.log('✓ 目录创建完成\n');
}

/**
 * 下载视频封面
 */
async function downloadVideoCovers() {
  console.log('========================================');
  console.log('下载视频封面...');
  console.log('========================================');

  // 查询所有未下载封面的视频
  const [videos] = await connection.execute(`
    SELECT id, bvid, cover_url, publish_date
    FROM videos
    WHERE cover_local IS NULL AND cover_url IS NOT NULL
    ORDER BY publish_date DESC
  `);

  console.log(`找到 ${videos.length} 个需要下载封面的视频\n`);

  for (let i = 0; i < videos.length; i++) {
    const video = videos[i];

    try {
      // 获取发布日期或使用当前日期
      let year, month;
      if (video.publish_date) {
        const date = new Date(video.publish_date);
        year = date.getFullYear();
        month = String(date.getMonth() + 1).padStart(2, '0');
      } else {
        const now = new Date();
        year = now.getFullYear();
        month = String(now.getMonth() + 1).padStart(2, '0');
      }

      // 创建目录
      const yearDir = path.join(COVERS_DIR, String(year));
      const monthDir = path.join(yearDir, month);
      if (!fs.existsSync(yearDir)) fs.mkdirSync(yearDir, { recursive: true });
      if (!fs.existsSync(monthDir)) fs.mkdirSync(monthDir, { recursive: true });

      // 生成文件名
      const ext = '.jpg'; // B站封面都是jpg
      const filename = `${video.bvid}${ext}`;
      const filepath = path.join(monthDir, filename);
      const relativePath = `covers/${year}/${month}/${filename}`;

      // 检查文件是否已存在
      if (fs.existsSync(filepath)) {
        // 更新数据库
        await connection.execute(
          'UPDATE videos SET cover_local = ? WHERE id = ?',
          [relativePath, video.id]
        );
        skippedCount++;
        process.stdout.write(`\r进度: ${i + 1}/${videos.length} (已下载: ${downloadedCount}, 失败: ${failedCount}, 跳过: ${skippedCount})`);
        continue;
      }

      // 下载图片
      await downloadFile(video.cover_url, filepath);

      // 更新数据库
      await connection.execute(
        'UPDATE videos SET cover_local = ? WHERE id = ?',
        [relativePath, video.id]
      );

      downloadedCount++;
      process.stdout.write(`\r进度: ${i + 1}/${videos.length} (已下载: ${downloadedCount}, 失败: ${failedCount}, 跳过: ${skippedCount})`);

      // 限速：每100ms下载一张
      await sleep(100);

    } catch (error) {
      console.error(`\n✗ 下载失败 (${video.bvid}): ${error.message}`);
      failedCount++;
    }
  }

  console.log(`\n✓ 视频封面下载完成\n`);
}

/**
 * 下载博主头像
 */
async function downloadBloggerAvatars() {
  console.log('========================================');
  console.log('下载博主头像...');
  console.log('========================================');

  // 查询所有未下载头像的博主
  const [bloggers] = await connection.execute(`
    SELECT id, uid, avatar_url
    FROM bloggers
    WHERE avatar_local IS NULL AND avatar_url IS NOT NULL
  `);

  console.log(`找到 ${bloggers.length} 个需要下载头像的博主\n`);

  for (let i = 0; i < bloggers.length; i++) {
    const blogger = bloggers[i];

    try {
      // 生成文件名
      const ext = '.jpg';
      const filename = `${blogger.uid}${ext}`;
      const filepath = path.join(AVATARS_DIR, filename);
      const relativePath = `avatars/${filename}`;

      // 检查文件是否已存在
      if (fs.existsSync(filepath)) {
        await connection.execute(
          'UPDATE bloggers SET avatar_local = ? WHERE id = ?',
          [relativePath, blogger.id]
        );
        skippedCount++;
        continue;
      }

      // 下载图片
      await downloadFile(blogger.avatar_url, filepath);

      // 更新数据库
      await connection.execute(
        'UPDATE bloggers SET avatar_local = ? WHERE id = ?',
        [relativePath, blogger.id]
      );

      downloadedCount++;
      process.stdout.write(`\r进度: ${i + 1}/${bloggers.length}`);

      // 限速
      await sleep(100);

    } catch (error) {
      console.error(`\n✗ 下载失败 (${blogger.uid}): ${error.message}`);
      failedCount++;
    }
  }

  console.log(`\n✓ 博主头像下载完成\n`);
}

/**
 * 下载文件
 */
function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;

    const file = fs.createWriteStream(filepath);

    protocol.get(url, (response) => {
      if (response.statusCode !== 200) {
        fs.unlinkSync(filepath);
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        resolve();
      });

      file.on('error', (err) => {
        fs.unlinkSync(filepath);
        reject(err);
      });
    }).on('error', (err) => {
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

/**
 * 延迟函数
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 执行主函数
main().catch(error => {
  console.error('程序异常:', error);
  process.exit(1);
});
