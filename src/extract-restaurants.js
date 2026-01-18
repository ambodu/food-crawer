#!/usr/bin/env node

/**
 * 餐厅信息提取器
 * 从视频数据中提取餐厅信息并聚合
 */

import * as store from './storage/json-store.js';
import * as aiAnalyzer from './parsers/ai-analyzer.js';
import fs from 'fs';

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  red: '\x1b[31m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * 从视频标题和描述中提取餐厅关键词
 */
function extractRestaurantKeywords(video) {
  const text = `${video.title} ${video.description || ''}`.toLowerCase();

  const keywords = {
    isExploration: false,
    hasLocation: false,
    hasPrice: false,
    cuisine: null,
    city: null,
    priceRange: null
  };

  // 探店关键词
  const explorationWords = ['探店', '打卡', '测评', '自助', '火锅', '日料', '烧烤', '餐厅', '饭店', '美食'];
  keywords.isExploration = explorationWords.some(word => text.includes(word));

  // 菜系类型
  const cuisineTypes = {
    '火锅': '火锅',
    '自助': '自助餐',
    '日料': '日本料理',
    '烧烤': '烧烤',
    '海鲜': '海鲜',
    '川菜': '川菜',
    '粤菜': '粤菜',
    '西餐': '西餐',
    '韩餐': '韩国料理',
    '东南亚': '东南亚菜'
  };

  for (const [key, value] of Object.entries(cuisineTypes)) {
    if (text.includes(key)) {
      keywords.cuisine = value;
      break;
    }
  }

  // 城市识别
  const cities = ['北京', '上海', '广州', '深圳', '杭州', '成都', '重庆', '西安', '南京', '武汉', '天津', '苏州', '长沙', '郑州', '青岛'];
  for (const city of cities) {
    if (text.includes(city)) {
      keywords.city = city;
      keywords.hasLocation = true;
      break;
    }
  }

  // 价格识别
  const priceMatch = text.match(/(\d+)元|人均(\d+)|(\d+)块/);
  if (priceMatch) {
    keywords.hasPrice = true;
    keywords.priceRange = parseInt(priceMatch[1] || priceMatch[2] || priceMatch[3]);
  }

  return keywords;
}

/**
 * 聚合视频数据，提取餐厅信息
 */
function aggregateRestaurantData() {
  log('\n' + '='.repeat(70), 'cyan');
  log('餐厅信息提取与聚合', 'bright');
  log('='.repeat(70) + '\n', 'cyan');

  const videos = store.getVideos();
  const videoList = Object.values(videos);

  log(`总视频数: ${videoList.length}`, 'cyan');

  // 分类统计
  const stats = {
    total: videoList.length,
    exploration: 0,
    withLocation: 0,
    withPrice: 0,
    byCuisine: {},
    byCity: {},
    byBlogger: {}
  };

  const explorationVideos = [];

  for (const video of videoList) {
    const keywords = extractRestaurantKeywords(video);

    if (keywords.isExploration) {
      stats.exploration++;
      explorationVideos.push({
        ...video,
        keywords
      });

      if (keywords.hasLocation) stats.withLocation++;
      if (keywords.hasPrice) stats.withPrice++;

      if (keywords.cuisine) {
        stats.byCuisine[keywords.cuisine] = (stats.byCuisine[keywords.cuisine] || 0) + 1;
      }

      if (keywords.city) {
        stats.byCity[keywords.city] = (stats.byCity[keywords.city] || 0) + 1;
      }

      const bloggerName = video.blogger?.name || '未知';
      stats.byBlogger[bloggerName] = (stats.byBlogger[bloggerName] || 0) + 1;
    }
  }

  // 显示统计
  log('统计结果:', 'bright');
  log(`  探店视频: ${stats.exploration} / ${stats.total} (${Math.round(stats.exploration/stats.total*100)}%)`, 'green');
  log(`  包含位置: ${stats.withLocation}`, 'cyan');
  log(`  包含价格: ${stats.withPrice}\n`, 'cyan');

  log('菜系分布:', 'bright');
  const sortedCuisines = Object.entries(stats.byCuisine).sort((a, b) => b[1] - a[1]);
  sortedCuisines.slice(0, 10).forEach(([cuisine, count]) => {
    log(`  ${cuisine}: ${count}`, 'cyan');
  });

  log('\n城市分布:', 'bright');
  const sortedCities = Object.entries(stats.byCity).sort((a, b) => b[1] - a[1]);
  sortedCities.slice(0, 10).forEach(([city, count]) => {
    log(`  ${city}: ${count}`, 'cyan');
  });

  log('\n博主探店视频数:', 'bright');
  const sortedBloggers = Object.entries(stats.byBlogger).sort((a, b) => b[1] - a[1]);
  sortedBloggers.slice(0, 10).forEach(([blogger, count]) => {
    log(`  ${blogger}: ${count}`, 'cyan');
  });

  // 保存聚合数据
  const aggregatedData = {
    generatedAt: new Date().toISOString(),
    stats,
    explorationVideos: explorationVideos.slice(0, 100) // 保存前100个探店视频
  };

  fs.writeFileSync('./data/restaurant-aggregated.json', JSON.stringify(aggregatedData, null, 2), 'utf-8');
  log(`\n✓ 聚合数据已保存: data/restaurant-aggregated.json`, 'green');

  // 生成AI分析批次
  generateAIAnalysisBatches(explorationVideos);

  return stats;
}

/**
 * 生成AI分析批次文件
 */
function generateAIAnalysisBatches(explorationVideos) {
  log('\n生成AI分析批次...', 'bright');

  const batchSize = 20;
  const batches = [];

  for (let i = 0; i < explorationVideos.length; i += batchSize) {
    const batch = explorationVideos.slice(i, i + batchSize);
    batches.push(batch);
  }

  log(`  共 ${batches.length} 个批次，每批 ${batchSize} 个视频`, 'cyan');

  // 保存第一批用于测试
  if (batches.length > 0) {
    const firstBatch = batches[0];
    const prompt = aiAnalyzer.generateBatchAnalysisPrompt(firstBatch);
    fs.writeFileSync('./data/ai-batch-1.txt', prompt, 'utf-8');
    log(`  ✓ 第一批AI提示词已保存: data/ai-batch-1.txt`, 'green');
  }

  // 保存所有批次索引
  const batchIndex = batches.map((batch, i) => ({
    batchNumber: i + 1,
    videoCount: batch.length,
    videos: batch.map(v => ({ bvid: v.bvid, title: v.title }))
  }));

  fs.writeFileSync('./data/ai-batches-index.json', JSON.stringify(batchIndex, null, 2), 'utf-8');
  log(`  ✓ 批次索引已保存: data/ai-batches-index.json\n`, 'green');
}

// 运行聚合
aggregateRestaurantData();
