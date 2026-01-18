#!/usr/bin/env node

/**
 * 自动化美食博主数据收集脚本
 * 功能：自动发现百万粉丝以上的美食博主，爬取视频，生成分析报告
 */

import * as discovery from './crawlers/blogger-discovery.js';
import * as bilibili from './crawlers/bilibili.js';
import * as store from './storage/json-store.js';
import * as aiAnalyzer from './parsers/ai-analyzer.js';
import fs from 'fs';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * 主流程：自动收集50+博主数据
 */
async function main() {
  log('\n' + '='.repeat(70), 'cyan');
  log('美食探店博主自动收集系统', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  const config = {
    minFans: 1000000,        // 最低粉丝数：100万
    targetBloggers: 50,      // 目标博主数量
    videosPerBlogger: 10     // 每个博主获取的视频数
  };

  log('配置信息:', 'bright');
  log(`  最低粉丝数: ${config.minFans.toLocaleString()}`, 'cyan');
  log(`  目标博主数: ${config.targetBloggers}`, 'cyan');
  log(`  每人视频数: ${config.videosPerBlogger}\n`, 'cyan');

  try {
    // 步骤1: 发现美食博主
    log('【步骤 1/4】发现美食博主...', 'bright');
    const bloggers = await discovery.discoverFoodBloggers(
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

    // 步骤2: 批量获取视频
    log('【步骤 2/4】批量获取视频...', 'bright');
    const videos = await bilibili.batchGetBloggerVideos(
      bloggers,
      config.videosPerBlogger
    );

    if (videos.length > 0) {
      store.saveVideos(videos);
      log(`✓ 已保存 ${videos.length} 个视频\n`, 'green');
    }

    // 步骤3: 生成数据报告
    log('【步骤 3/4】生成数据报告...', 'bright');
    generateReport(bloggers, videos);

    // 步骤4: 生成AI分析提示词
    log('【步骤 4/4】生成AI分析提示词...', 'bright');
    generateAIPrompts(videos);

    log('\n' + '='.repeat(70), 'cyan');
    log('✓ 数据收集完成！', 'green');
    log('='.repeat(70) + '\n', 'cyan');

    showNextSteps();

  } catch (error) {
    log(`\n✗ 发生错误: ${error.message}`, 'yellow');
    console.error(error);
  }
}

/**
 * 生成数据报告
 */
function generateReport(bloggers, videos) {
  const report = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalBloggers: bloggers.length,
      totalVideos: videos.length,
      avgVideosPerBlogger: Math.round(videos.length / bloggers.length),
      totalFans: bloggers.reduce((sum, b) => sum + (b.fans || 0), 0)
    },
    bloggers: bloggers.map(b => ({
      name: b.name,
      uid: b.uid,
      fans: b.fans,
      videos: b.videos,
      keyword: b.keyword
    })),
    topBloggers: bloggers
      .sort((a, b) => b.fans - a.fans)
      .slice(0, 10)
      .map(b => ({
        name: b.name,
        fans: b.fans.toLocaleString()
      }))
  };

  const reportPath = './data/report.json';
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf-8');
  log(`  报告已保存: ${reportPath}`, 'cyan');

  // 显示摘要
  log(`\n  数据摘要:`, 'bright');
  log(`    博主总数: ${report.summary.totalBloggers}`, 'cyan');
  log(`    视频总数: ${report.summary.totalVideos}`, 'cyan');
  log(`    总粉丝数: ${report.summary.totalFans.toLocaleString()}`, 'cyan');
  log(`    平均每人: ${report.summary.avgVideosPerBlogger} 个视频\n`, 'cyan');
}

/**
 * 生成AI分析提示词文件
 */
function generateAIPrompts(videos) {
  const unparsedVideos = videos.slice(0, 50); // 取前50个视频
  const prompt = aiAnalyzer.generateBatchAnalysisPrompt(unparsedVideos);

  const promptPath = './data/ai-analysis-prompt.txt';
  fs.writeFileSync(promptPath, prompt, 'utf-8');
  log(`  AI提示词已保存: ${promptPath}`, 'cyan');
  log(`  包含 ${unparsedVideos.length} 个视频待分析\n`, 'cyan');
}

/**
 * 显示后续步骤
 */
function showNextSteps() {
  log('后续步骤:', 'bright');
  log('  1. 查看数据报告: cat data/report.json', 'cyan');
  log('  2. 查看博主列表: cat data/bloggers.json', 'cyan');
  log('  3. 查看视频列表: cat data/videos.json', 'cyan');
  log('  4. 使用AI分析视频内容:', 'cyan');
  log('     - 复制 data/ai-analysis-prompt.txt 的内容', 'yellow');
  log('     - 发送给Claude或其他AI助手', 'yellow');
  log('     - 获取餐厅信息的JSON结果\n', 'yellow');
}

// 运行主程序
main().catch(console.error);
