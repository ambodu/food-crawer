#!/usr/bin/env node

import readline from 'readline';
import * as store from './storage/json-store.js';
import * as bilibili from './crawlers/bilibili.js';
import * as prompt from './parsers/prompt.js';

// 命令行颜色
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

// 创建 readline 接口
function createReadline() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
}

// 异步读取单行输入
function question(rl, prompt) {
  return new Promise(resolve => {
    rl.question(prompt, answer => resolve(answer));
  });
}

// 异步读取多行输入（连续两个空行结束）
async function readMultilineInput(rl) {
  const lines = [];
  let emptyLineCount = 0;

  return new Promise(resolve => {
    const lineHandler = (line) => {
      if (line.trim() === '') {
        emptyLineCount++;
        if (emptyLineCount >= 2) {
          rl.removeListener('line', lineHandler);
          resolve(lines.join('\n'));
          return;
        }
      } else {
        emptyLineCount = 0;
      }
      lines.push(line);
    };
    rl.on('line', lineHandler);
  });
}

// ==================== 命令处理 ====================

// 显示帮助
function showHelp() {
  console.log(`
${colors.bright}美食探店视频爬虫${colors.reset}

${colors.cyan}博主管理:${colors.reset}
  blogger add <uid> <name>  添加博主
  blogger list              列出所有博主
  blogger remove <uid>      删除博主

${colors.cyan}视频爬取:${colors.reset}
  fetch <uid>               爬取指定博主的视频
  fetch --all               爬取所有博主的视频
  video <bvid>              获取单个视频详情

${colors.cyan}解析流程:${colors.reset}
  parse                     显示待解析的视频列表
  parse <bvid>              生成指定视频的解析提示词
  save <bvid>               保存视频的解析结果（交互式输入）

${colors.cyan}数据查询:${colors.reset}
  list                      列出所有餐厅
  search <keyword>          搜索餐厅
  stats                     显示统计信息

${colors.cyan}其他:${colors.reset}
  help                      显示帮助信息
`);
}

// 添加博主
async function addBlogger(uid, name) {
  if (!uid || !name) {
    log('用法: blogger add <uid> <name>', 'red');
    return;
  }

  // 尝试获取博主信息验证 UID 是否有效
  log(`正在验证博主 UID: ${uid}...`, 'yellow');
  const userInfo = await bilibili.getUserInfo(uid);

  if (userInfo) {
    const blogger = store.addBlogger(uid, userInfo.name);
    log(`✓ 添加博主成功: ${userInfo.name} (UID: ${uid})`, 'green');
    if (userInfo.fans) {
      log(`  粉丝数: ${userInfo.fans}`, 'cyan');
    }
  } else {
    // 即使获取失败也允许添加（API 可能有限制）
    const blogger = store.addBlogger(uid, name);
    log(`✓ 添加博主: ${name} (UID: ${uid})`, 'green');
    log('  注意: 无法验证博主信息，请确认 UID 正确', 'yellow');
  }
}

// 列出博主
function listBloggers() {
  const bloggers = store.getBloggers();
  const list = Object.values(bloggers);

  if (list.length === 0) {
    log('暂无博主，使用 "blogger add <uid> <name>" 添加', 'yellow');
    return;
  }

  log(`\n共 ${list.length} 个博主:\n`, 'bright');
  list.forEach((b, i) => {
    console.log(`  ${i + 1}. ${b.name} (UID: ${b.uid})`);
  });
  console.log();
}

// 删除博主
function removeBlogger(uid) {
  if (!uid) {
    log('用法: blogger remove <uid>', 'red');
    return;
  }
  if (store.removeBlogger(uid)) {
    log(`✓ 已删除博主 (UID: ${uid})`, 'green');
  } else {
    log(`博主不存在 (UID: ${uid})`, 'red');
  }
}

// 爬取视频
async function fetchVideos(uid) {
  if (uid === '--all') {
    const bloggers = store.getBloggers();
    const list = Object.values(bloggers);

    if (list.length === 0) {
      log('暂无博主，请先添加博主', 'yellow');
      return;
    }

    for (const blogger of list) {
      await fetchBloggerVideos(blogger.uid, blogger.name);
    }
  } else {
    const blogger = store.getBlogger(uid);
    const name = blogger?.name || `UID:${uid}`;
    await fetchBloggerVideos(uid, name);
  }
}

async function fetchBloggerVideos(uid, name) {
  log(`\n开始爬取: ${name} (${uid})`, 'cyan');

  // 先尝试直接API
  let videos = await bilibili.getAllUserVideos(uid, 5);

  // 如果直接API失败，使用搜索API
  if (videos.length === 0) {
    log('  直接API受限，改用搜索方式...', 'yellow');
    videos = await bilibili.getVideosBySearch(name, uid, 3);
  }

  if (videos.length === 0) {
    log('  未获取到视频', 'yellow');
    return;
  }

  // 保存视频
  store.saveVideos(videos);
  log(`✓ 已保存 ${videos.length} 个视频`, 'green');
}

// 获取单个视频详情
async function getVideoDetail(bvid) {
  if (!bvid) {
    log('用法: video <bvid>', 'red');
    return;
  }

  log(`获取视频详情: ${bvid}...`, 'yellow');
  const video = await bilibili.getVideoInfo(bvid);

  if (video) {
    console.log(`
标题: ${video.title}
博主: ${video.blogger.name}
发布: ${video.pubDate}
时长: ${Math.floor(video.duration / 60)}:${String(video.duration % 60).padStart(2, '0')}
播放: ${video.playCount}
链接: ${video.url}

简介:
${video.description || '无'}

标签: ${video.tags?.join(', ') || '无'}
`);
    // 保存到本地
    store.saveVideo(video);
    log('✓ 视频信息已保存', 'green');
  } else {
    log('获取视频详情失败', 'red');
  }
}

// 显示待解析视频
function showUnparsedVideos() {
  const unparsed = store.getUnparsedVideos();

  if (unparsed.length === 0) {
    log('没有待解析的视频', 'green');
    return;
  }

  log(`\n待解析视频 (${unparsed.length} 个):\n`, 'bright');

  unparsed.slice(0, 20).forEach((v, i) => {
    console.log(`  ${i + 1}. [${v.bvid}] ${v.title}`);
    console.log(`     ${colors.cyan}${v.url}${colors.reset}`);
    console.log(`     博主: ${v.blogger?.name || '未知'} | 发布: ${v.pubDate || '未知'}`);
    console.log();
  });

  if (unparsed.length > 20) {
    log(`  ... 还有 ${unparsed.length - 20} 个视频`, 'yellow');
  }

  console.log(`${colors.yellow}提示: 使用 "parse <bvid>" 生成解析提示词${colors.reset}\n`);
}

// 生成解析提示词
function generateParsePrompt(bvid) {
  const video = store.getVideo(bvid);

  if (!video) {
    log(`视频不存在: ${bvid}`, 'red');
    log('请先使用 "fetch" 命令爬取视频，或使用 "video <bvid>" 获取视频详情', 'yellow');
    return;
  }

  log('\n========== 复制以下内容发送给 Claude ==========\n', 'cyan');
  console.log(prompt.generateParsePrompt(video.url, video));
  log('\n===============================================\n', 'cyan');

  log(`提示: 获得解析结果后，使用 "save ${bvid}" 保存`, 'yellow');
}

// 保存解析结果
async function saveParseResult(bvid) {
  if (!bvid) {
    log('用法: save <bvid>', 'red');
    return;
  }

  const video = store.getVideo(bvid);
  if (!video) {
    log(`视频不存在: ${bvid}`, 'red');
    return;
  }

  log(`\n视频: ${video.title}`, 'bright');
  log(`博主: ${video.blogger?.name || '未知'}`, 'cyan');
  console.log(prompt.getInputPrompt());

  const rl = createReadline();

  try {
    log('输入 JSON 数据 (连续两次回车结束):', 'yellow');
    const input = await readMultilineInput(rl);

    const result = prompt.parseRestaurantInput(input);

    if (!result.success) {
      log(`解析失败: ${result.error}`, 'red');
      return;
    }

    // 添加来源信息
    result.data.sourceVideo = bvid;
    result.data.blogger = video.blogger?.name || '未知';

    // 保存餐厅
    const saved = store.saveRestaurant(result.data);

    // 标记视频已解析
    store.markVideoParsed(bvid);

    log('\n✓ 保存成功！', 'green');
    console.log(prompt.formatRestaurantDisplay(saved));
  } finally {
    rl.close();
  }
}

// 列出所有餐厅
function listRestaurants() {
  const restaurants = store.getRestaurants();
  const list = Object.values(restaurants);

  if (list.length === 0) {
    log('暂无餐厅数据', 'yellow');
    return;
  }

  log(`\n共 ${list.length} 家餐厅:\n`, 'bright');

  list.forEach(r => {
    const stars = r.rating ? '★'.repeat(r.rating) : '';
    const price = r.pricePerPerson ? `¥${r.pricePerPerson}` : '价格未知';
    console.log(`  ${colors.bright}${r.name}${colors.reset}`);
    console.log(`    ${r.city || ''} ${r.address || ''}`);
    console.log(`    ${price} ${stars}`);
    console.log(`    ${colors.cyan}${r.summary || ''}${colors.reset}`);
    console.log();
  });
}

// 搜索餐厅
function searchRestaurants(keyword) {
  if (!keyword) {
    log('用法: search <keyword>', 'red');
    return;
  }

  const results = store.searchRestaurants(keyword);

  if (results.length === 0) {
    log(`未找到包含 "${keyword}" 的餐厅`, 'yellow');
    return;
  }

  log(`\n找到 ${results.length} 个结果:\n`, 'bright');

  results.forEach(r => {
    console.log(prompt.formatRestaurantDisplay(r));
  });
}

// 显示统计
function showStats() {
  const stats = store.getStats();

  console.log(`
${colors.bright}数据统计${colors.reset}
─────────────────────────
  博主数量:     ${stats.bloggerCount}
  视频总数:     ${stats.videoCount}
  待解析:       ${colors.yellow}${stats.unparsedVideoCount}${colors.reset}
  已解析:       ${colors.green}${stats.parsedVideoCount}${colors.reset}
  餐厅数量:     ${stats.restaurantCount}
─────────────────────────
`);
}

// ==================== 主入口 ====================

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === 'help') {
    showHelp();
    return;
  }

  switch (command) {
    // 博主管理
    case 'blogger':
      const subCmd = args[1];
      if (subCmd === 'add') {
        await addBlogger(args[2], args[3]);
      } else if (subCmd === 'list') {
        listBloggers();
      } else if (subCmd === 'remove') {
        removeBlogger(args[2]);
      } else {
        log('用法: blogger <add|list|remove> [args]', 'red');
      }
      break;

    // 视频爬取
    case 'fetch':
      await fetchVideos(args[1] || '--all');
      break;

    case 'video':
      await getVideoDetail(args[1]);
      break;

    // 解析流程
    case 'parse':
      if (args[1]) {
        generateParsePrompt(args[1]);
      } else {
        showUnparsedVideos();
      }
      break;

    case 'save':
      await saveParseResult(args[1]);
      break;

    // 数据查询
    case 'list':
      listRestaurants();
      break;

    case 'search':
      searchRestaurants(args.slice(1).join(' '));
      break;

    case 'stats':
      showStats();
      break;

    default:
      log(`未知命令: ${command}`, 'red');
      log('使用 "help" 查看帮助', 'yellow');
  }
}

main().catch(console.error);
