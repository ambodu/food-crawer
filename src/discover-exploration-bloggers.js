#!/usr/bin/env node

/**
 * 发现探店博主（10万粉丝以上）
 * 专注于美食探店领域
 */

import * as discovery from './crawlers/blogger-discovery.js';
import * as bilibili from './crawlers/bilibili.js';
import * as store from './storage/json-store.js';
import fs from 'fs';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * 探店专用关键词（更精准）
 */
const EXPLORATION_KEYWORDS = [
  '探店',
  '美食探店',
  '探店vlog',
  '火锅探店',
  '自助餐探店',
  '日料探店',
  '烧烤探店',
  '餐厅测评',
  '美食测评',
  '吃播探店',
  '美食打卡',
  '网红餐厅',
  '美食推荐',
  '探店博主',
  '美食vlog'
];

/**
 * 搜索探店博主
 */
async function searchExplorationBloggers(minFans = 100000, targetCount = 100) {
  log('\n' + '='.repeat(70), 'cyan');
  log('发现探店博主（10万粉丝以上）', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  const allBloggers = new Map();

  for (const keyword of EXPLORATION_KEYWORDS) {
    if (allBloggers.size >= targetCount) {
      log(`\n已达到目标数量 ${targetCount}，停止搜索`, 'green');
      break;
    }

    const bloggers = await discovery.searchFoodBloggers(keyword, minFans, 5);

    for (const blogger of bloggers) {
      if (!allBloggers.has(blogger.uid)) {
        allBloggers.set(blogger.uid, blogger);
      }
    }

    log(`  当前累计: ${allBloggers.size} 个博主\n`, 'cyan');
  }

  const result = Array.from(allBloggers.values())
    .sort((a, b) => b.fans - a.fans)
    .slice(0, targetCount);

  log('='.repeat(70), 'cyan');
  log(`发现完成！共找到 ${result.length} 个探店博主\n`, 'green');

  return result;
}

/**
 * 主流程
 */
async function main() {
  const config = {
    minFans: 100000,      // 10万粉丝
    targetBloggers: 100,  // 目标100个博主
    videosPerBlogger: 30  // 每人30个视频
  };

  log('配置信息:', 'bright');
  log(`  最低粉丝数: ${config.minFans.toLocaleString()}`, 'cyan');
  log(`  目标博主数: ${config.targetBloggers}`, 'cyan');
  log(`  每人视频数: ${config.videosPerBlogger}\n`, 'cyan');

  try {
    // 步骤1: 发现探店博主
    log('【步骤 1/3】发现探店博主...', 'bright');
    const bloggers = await searchExplorationBloggers(
      config.minFans,
      config.targetBloggers
    );

    if (bloggers.length === 0) {
      log('未找到符合条件的博主', 'yellow');
      return;
    }

    // 保存博主信息
    bloggers.forEach(b => store.addBlogger(b.uid, b.name, b));
    log(`✓ 已保存 ${bloggers.length} 个博主信息\n`, 'green');

    // 保存博主列表报告
    const report = {
      generatedAt: new Date().toISOString(),
      config,
      bloggers: bloggers.map(b => ({
        name: b.name,
        uid: b.uid,
        fans: b.fans,
        keyword: b.keyword
      }))
    };

    fs.writeFileSync('./data/exploration-bloggers.json', JSON.stringify(report, null, 2), 'utf-8');
    log(`✓ 博主列表已保存: data/exploration-bloggers.json\n`, 'green');

    log('='.repeat(70), 'cyan');
    log('✓ 发现完成！', 'green');
    log('='.repeat(70) + '\n', 'cyan');

    showNextSteps(bloggers.length);

  } catch (error) {
    log(`\n✗ 发生错误: ${error.message}`, 'yellow');
    console.error(error);
  }
}

function showNextSteps(count) {
  log('后续步骤:', 'bright');
  log(`  1. 同步视频: npm run sync`, 'cyan');
  log(`  2. 提取餐厅: npm run extract`, 'cyan');
  log(`  3. 查看数据: cat data/exploration-bloggers.json\n`, 'cyan');
}

main().catch(console.error);
