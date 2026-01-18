#!/usr/bin/env node

/**
 * 视频同步更新脚本
 * 功能：批量更新所有博主的最新视频
 */

import * as bilibili from './crawlers/bilibili.js';
import * as store from './storage/json-store.js';
import fs from 'fs';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  red: '\x1b[31m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * 同步所有博主的视频
 */
async function syncAllVideos(options = {}) {
  const {
    videosPerBlogger = 30,  // 每个博主获取的视频数
    maxPages = 3,            // 最大页数
    onlyNew = false          // 是否只获取新视频
  } = options;

  log('\n' + '='.repeat(70), 'cyan');
  log('视频同步更新系统', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  const bloggers = store.getBloggers();
  const bloggerList = Object.values(bloggers);

  if (bloggerList.length === 0) {
    log('没有博主数据，请先添加博主', 'yellow');
    return;
  }

  log(`配置信息:`, 'bright');
  log(`  博主总数: ${bloggerList.length}`, 'cyan');
  log(`  每人视频数: ${videosPerBlogger}`, 'cyan');
  log(`  更新模式: ${onlyNew ? '仅新视频' : '全量更新'}\n`, 'cyan');

  const stats = {
    total: bloggerList.length,
    success: 0,
    failed: 0,
    newVideos: 0,
    startTime: Date.now()
  };

  log('开始同步视频...', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  for (let i = 0; i < bloggerList.length; i++) {
    const blogger = bloggerList[i];
    const progress = `[${i + 1}/${bloggerList.length}]`;

    log(`${progress} ${blogger.name} (UID: ${blogger.uid})`, 'bright');

    try {
      // 获取博主信息（包括粉丝数）
      const userInfo = await bilibili.getUserInfo(blogger.uid);
      if (userInfo) {
        log(`  粉丝数: ${userInfo.fans?.toLocaleString() || '未知'}`, 'cyan');
      }

      // 获取视频
      const videos = await bilibili.getAllUserVideos(
        blogger.uid,
        Math.ceil(videosPerBlogger / 30)
      );

      if (videos.length > 0) {
        const limitedVideos = videos.slice(0, videosPerBlogger);

        // 保存视频
        const savedCount = store.saveVideos(limitedVideos);
        stats.newVideos += savedCount;
        stats.success++;

        log(`  ✓ 获取 ${limitedVideos.length} 个视频 (新增 ${savedCount} 个)`, 'green');
      } else {
        log(`  ⚠ 未获取到视频`, 'yellow');
        stats.success++;
      }

      // 延迟避免请求过快
      await new Promise(resolve => setTimeout(resolve, 2000));

    } catch (error) {
      stats.failed++;
      log(`  ✗ 获取失败: ${error.message}`, 'red');
    }

    console.log();
  }

  // 显示统计信息
  const duration = Math.round((Date.now() - stats.startTime) / 1000);

  log('='.repeat(70), 'cyan');
  log('同步完成！', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  log('统计信息:', 'bright');
  log(`  成功: ${stats.success}/${stats.total}`, 'green');
  log(`  失败: ${stats.failed}/${stats.total}`, stats.failed > 0 ? 'red' : 'cyan');
  log(`  新增视频: ${stats.newVideos}`, 'green');
  log(`  耗时: ${duration} 秒\n`, 'cyan');

  // 生成同步报告
  generateSyncReport(stats);
}

/**
 * 生成同步报告
 */
function generateSyncReport(stats) {
  const report = {
    syncTime: new Date().toISOString(),
    stats,
    videoStats: store.getStats()
  };

  const reportPath = './data/sync-report.json';
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
  log(`同步报告已保存: ${reportPath}\n`, 'cyan');
}

// 解析命令行参数
const args = process.argv.slice(2);
const options = {
  videosPerBlogger: 30,
  maxPages: 3,
  onlyNew: false
};

// 解析参数
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--videos' && args[i + 1]) {
    options.videosPerBlogger = parseInt(args[i + 1]);
  }
  if (args[i] === '--only-new') {
    options.onlyNew = true;
  }
}

// 运行同步
syncAllVideos(options).catch(console.error);
