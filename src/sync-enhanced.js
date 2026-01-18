#!/usr/bin/env node

/**
 * 增强版视频同步脚本
 * 使用多种策略绕过API限制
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
 * 增强版获取博主视频（多策略）
 */
async function getBloggerVideosEnhanced(uid, name, maxVideos = 30) {
  let videos = [];

  // 策略1: 直接API
  try {
    log(`  策略1: 使用直接API...`, 'cyan');
    videos = await bilibili.getAllUserVideos(uid, Math.ceil(maxVideos / 30));
    if (videos.length > 0) {
      log(`  ✓ 直接API成功，获取 ${videos.length} 个视频`, 'green');
      return videos.slice(0, maxVideos);
    }
  } catch (error) {
    log(`  ✗ 直接API失败: ${error.message}`, 'yellow');
  }

  // 策略2: 搜索API（使用博主名称）
  try {
    log(`  策略2: 使用搜索API...`, 'cyan');
    await new Promise(resolve => setTimeout(resolve, 2000));
    videos = await bilibili.getVideosBySearch(name, uid, 3);
    if (videos.length > 0) {
      log(`  ✓ 搜索API成功，获取 ${videos.length} 个视频`, 'green');
      return videos.slice(0, maxVideos);
    }
  } catch (error) {
    log(`  ✗ 搜索API失败: ${error.message}`, 'yellow');
  }

  // 策略3: 页面抓取
  try {
    log(`  策略3: 使用页面抓取...`, 'cyan');
    await new Promise(resolve => setTimeout(resolve, 2000));
    videos = await bilibili.getUserVideosFromPage(uid);
    if (videos.length > 0) {
      log(`  ✓ 页面抓取成功，获取 ${videos.length} 个视频`, 'green');
      return videos.slice(0, maxVideos);
    }
  } catch (error) {
    log(`  ✗ 页面抓取失败: ${error.message}`, 'yellow');
  }

  return [];
}

/**
 * 同步所有博主的视频
 */
async function syncAllVideosEnhanced(options = {}) {
  const {
    videosPerBlogger = 30,
    skipExisting = false
  } = options;

  log('\n' + '='.repeat(70), 'cyan');
  log('增强版视频同步系统', 'bright');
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
  log(`  跳过已有: ${skipExisting ? '是' : '否'}\n`, 'cyan');

  const stats = {
    total: bloggerList.length,
    success: 0,
    failed: 0,
    newVideos: 0,
    totalVideos: 0,
    startTime: Date.now()
  };

  log('开始同步视频...', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  for (let i = 0; i < bloggerList.length; i++) {
    const blogger = bloggerList[i];
    const progress = `[${i + 1}/${bloggerList.length}]`;

    log(`${progress} ${blogger.name} (UID: ${blogger.uid})`, 'bright');

    try {
      const videos = await getBloggerVideosEnhanced(
        blogger.uid,
        blogger.name,
        videosPerBlogger
      );

      if (videos.length > 0) {
        const savedCount = store.saveVideos(videos);
        stats.newVideos += savedCount;
        stats.totalVideos += videos.length;
        stats.success++;

        log(`  ✓ 成功获取 ${videos.length} 个视频 (新增 ${savedCount} 个)`, 'green');
      } else {
        log(`  ⚠ 所有策略均失败，未获取到视频`, 'yellow');
        stats.failed++;
      }

      // 延迟避免请求过快
      await new Promise(resolve => setTimeout(resolve, 3000));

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
  log(`  获取视频总数: ${stats.totalVideos}`, 'cyan');
  log(`  新增视频: ${stats.newVideos}`, 'green');
  log(`  耗时: ${duration} 秒\n`, 'cyan');

  // 生成同步报告
  generateSyncReport(stats);

  // 显示后续步骤
  showNextSteps();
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

/**
 * 显示后续步骤
 */
function showNextSteps() {
  log('后续步骤:', 'bright');
  log('  1. 查看视频数据: cat data/videos.json', 'cyan');
  log('  2. 查看同步报告: cat data/sync-report.json', 'cyan');
  log('  3. 查看统计信息: npm start stats', 'cyan');
  log('  4. 再次同步更新: npm run sync:enhanced\n', 'cyan');
}

// 解析命令行参数
const args = process.argv.slice(2);
const options = {
  videosPerBlogger: 30,
  skipExisting: false
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--videos' && args[i + 1]) {
    options.videosPerBlogger = parseInt(args[i + 1]);
  }
  if (args[i] === '--skip-existing') {
    options.skipExisting = true;
  }
}

// 运行同步
syncAllVideosEnhanced(options).catch(console.error);
