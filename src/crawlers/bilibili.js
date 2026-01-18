import axios from 'axios';
import * as cheerio from 'cheerio';

const BASE_URL = 'https://api.bilibili.com';

// 默认请求头，模拟浏览器
const DEFAULT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Referer': 'https://www.bilibili.com',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
  'Cookie': 'buvid3=random' // 添加基础cookie
};

// 延迟函数，避免请求过快
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 获取用户信息
 * @param {string} uid - 用户UID
 */
export async function getUserInfo(uid) {
  try {
    const response = await axios.get(`${BASE_URL}/x/space/wbi/acc/info`, {
      params: { mid: uid },
      headers: DEFAULT_HEADERS
    });

    if (response.data.code === 0) {
      const data = response.data.data;
      return {
        uid: data.mid,
        name: data.name,
        face: data.face,
        sign: data.sign,
        fans: data.fans
      };
    }
    return null;
  } catch (error) {
    console.error(`获取用户信息失败 (UID: ${uid}):`, error.message);
    return null;
  }
}

/**
 * 从用户空间页面抓取视频列表
 * @param {string} uid - 用户UID
 */
export async function getUserVideosFromPage(uid) {
  try {
    const response = await axios.get(`https://space.bilibili.com/${uid}/video`, {
      headers: {
        ...DEFAULT_HEADERS,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // 尝试从页面的 __INITIAL_STATE__ 中提取数据
    let scriptContent = '';
    $('script').each((i, el) => {
      const text = $(el).html() || '';
      if (text.includes('__INITIAL_STATE__')) {
        scriptContent = text;
      }
    });

    if (scriptContent) {
      const match = scriptContent.match(/window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});/);
      if (match) {
        const data = JSON.parse(match[1]);
        if (data.video?.list) {
          return data.video.list.map(v => ({
            bvid: v.bvid,
            aid: v.aid,
            title: v.title,
            description: v.description || '',
            pic: v.pic,
            duration: v.length,
            pubDate: v.created ? new Date(v.created * 1000).toISOString().split('T')[0] : '',
            playCount: v.play,
            blogger: { uid: String(uid), name: data.space?.info?.name || '' },
            url: `https://www.bilibili.com/video/${v.bvid}`
          }));
        }
      }
    }
    return [];
  } catch (error) {
    console.error(`从页面获取视频失败 (UID: ${uid}):`, error.message);
    return [];
  }
}

/**
 * 获取用户视频列表（使用旧版API）
 * @param {string} uid - 用户UID
 * @param {number} pageSize - 每页数量（默认30）
 * @param {number} pageNum - 页码（默认1）
 * @param {string} keyword - 搜索关键词（可选，用于过滤美食相关视频）
 */
export async function getUserVideos(uid, pageSize = 30, pageNum = 1, keyword = '') {
  try {
    // 使用旧版 API（不需要 wbi 签名）
    const params = {
      mid: uid,
      ps: pageSize,
      pn: pageNum,
      order: 'pubdate',
      tid: 0 // 全部分区
    };

    const response = await axios.get(`${BASE_URL}/x/space/arc/search`, {
      params,
      headers: DEFAULT_HEADERS
    });

    if (response.data.code === 0 && response.data.data?.list?.vlist) {
      const data = response.data.data;
      const videos = data.list.vlist.map(v => ({
        bvid: v.bvid,
        aid: v.aid,
        title: v.title,
        description: v.description,
        pic: v.pic,
        duration: v.length,
        pubDate: new Date(v.created * 1000).toISOString().split('T')[0],
        playCount: v.play,
        commentCount: v.comment,
        blogger: {
          uid: String(uid),
          name: v.author
        },
        url: `https://www.bilibili.com/video/${v.bvid}`
      }));

      return {
        videos,
        page: {
          current: pageNum,
          size: pageSize,
          total: data.page.count
        }
      };
    }
    return { videos: [], page: { current: 1, size: pageSize, total: 0 } };
  } catch (error) {
    console.error(`获取用户视频列表失败 (UID: ${uid}):`, error.message);
    return { videos: [], page: { current: 1, size: pageSize, total: 0 } };
  }
}

/**
 * 获取用户所有视频（自动翻页）
 * @param {string} uid - 用户UID
 * @param {number} maxPages - 最大页数（默认10）
 * @param {string} keyword - 搜索关键词
 */
export async function getAllUserVideos(uid, maxPages = 10, keyword = '') {
  const allVideos = [];
  let pageNum = 1;

  console.log(`开始爬取用户 ${uid} 的视频...`);

  while (pageNum <= maxPages) {
    const result = await getUserVideos(uid, 30, pageNum, keyword);

    if (result.videos.length === 0) {
      break;
    }

    allVideos.push(...result.videos);
    console.log(`  第 ${pageNum} 页: 获取 ${result.videos.length} 个视频`);

    // 检查是否还有更多
    if (allVideos.length >= result.page.total) {
      break;
    }

    pageNum++;
    // 延迟避免触发限制
    await delay(1000);
  }

  console.log(`完成！共获取 ${allVideos.length} 个视频`);
  return allVideos;
}

/**
 * 通过搜索获取博主视频（备用方案）
 * @param {string} bloggerName - 博主名称
 * @param {string} uid - 博主UID（用于过滤）
 * @param {number} maxPages - 最大页数
 */
export async function getVideosBySearch(bloggerName, uid = '', maxPages = 10) {
  const allVideos = [];
  let pageNum = 1;
  const seenBvids = new Set();

  console.log(`通过搜索获取 "${bloggerName}" 的视频...`);

  // 更多搜索关键词组合
  const keywords = [
    bloggerName,
    `${bloggerName} 探店`,
    `${bloggerName} 美食`,
    `${bloggerName} 自助`,
    `${bloggerName} 火锅`,
    `${bloggerName} 测评`
  ];

  for (const keyword of keywords) {
    pageNum = 1;
    console.log(`  搜索: "${keyword}"`);
    let emptyCount = 0;

    while (pageNum <= maxPages) {
      await delay(2000); // 增加延迟避免频率限制

      const result = await searchVideos(keyword, 50, pageNum);

      if (result.videos.length === 0) {
        break;
      }

      // 过滤只保留该博主的视频
      const bloggerVideos = result.videos.filter(v => {
        // 通过UID或名称匹配
        const isMatch = (uid && v.blogger.uid === uid) ||
                        v.blogger.name === bloggerName ||
                        v.blogger.name.includes(bloggerName) ||
                        bloggerName.includes(v.blogger.name);
        const isNew = !seenBvids.has(v.bvid);

        if (isMatch && isNew) {
          seenBvids.add(v.bvid);
          return true;
        }
        return false;
      });

      allVideos.push(...bloggerVideos);

      if (bloggerVideos.length > 0) {
        console.log(`    第 ${pageNum} 页: 找到 ${bloggerVideos.length} 个相关视频 (累计: ${allVideos.length})`);
        emptyCount = 0;
      } else {
        emptyCount++;
      }

      pageNum++;

      // 如果连续3页没有找到相关视频就停止当前关键词
      if (emptyCount >= 3) {
        break;
      }
    }
  }

  console.log(`搜索完成！共获取 ${allVideos.length} 个视频`);
  return allVideos;
}

/**
 * 获取单个视频的详细信息
 * @param {string} bvid - 视频BV号
 */
export async function getVideoInfo(bvid) {
  try {
    const response = await axios.get(`${BASE_URL}/x/web-interface/view`, {
      params: { bvid },
      headers: DEFAULT_HEADERS
    });

    if (response.data.code === 0) {
      const v = response.data.data;
      return {
        bvid: v.bvid,
        aid: v.aid,
        title: v.title,
        description: v.desc,
        pic: v.pic,
        duration: v.duration, // 秒数
        pubDate: new Date(v.pubdate * 1000).toISOString().split('T')[0],
        playCount: v.stat.view,
        likeCount: v.stat.like,
        coinCount: v.stat.coin,
        favoriteCount: v.stat.favorite,
        commentCount: v.stat.reply,
        shareCount: v.stat.share,
        blogger: {
          uid: String(v.owner.mid),
          name: v.owner.name,
          face: v.owner.face
        },
        tags: v.tags?.map(t => t.tag_name) || [],
        url: `https://www.bilibili.com/video/${v.bvid}`
      };
    }
    return null;
  } catch (error) {
    console.error(`获取视频详情失败 (BVID: ${bvid}):`, error.message);
    return null;
  }
}

/**
 * 从URL中提取BV号
 * @param {string} url - B站视频URL
 */
export function extractBvid(url) {
  const match = url.match(/BV[a-zA-Z0-9]+/);
  return match ? match[0] : null;
}

/**
 * 搜索B站视频
 * @param {string} keyword - 搜索关键词
 * @param {number} pageSize - 每页数量
 * @param {number} pageNum - 页码
 */
export async function searchVideos(keyword, pageSize = 20, pageNum = 1) {
  try {
    const response = await axios.get(`${BASE_URL}/x/web-interface/search/type`, {
      params: {
        search_type: 'video',
        keyword,
        page: pageNum,
        page_size: pageSize,
        order: 'pubdate'
      },
      headers: DEFAULT_HEADERS
    });

    if (response.data.code === 0) {
      const data = response.data.data;
      const videos = (data.result || []).map(v => ({
        bvid: v.bvid,
        aid: v.aid,
        title: v.title.replace(/<[^>]+>/g, ''), // 移除高亮标签
        description: v.description,
        pic: v.pic,
        duration: v.duration,
        pubDate: v.pubdate,
        playCount: v.play,
        blogger: {
          uid: String(v.mid),
          name: v.author
        },
        url: `https://www.bilibili.com/video/${v.bvid}`
      }));

      return {
        videos,
        page: {
          current: pageNum,
          size: pageSize,
          total: data.numResults
        }
      };
    }
    return { videos: [], page: { current: 1, size: pageSize, total: 0 } };
  } catch (error) {
    console.error(`搜索视频失败 (关键词: ${keyword}):`, error.message);
    return { videos: [], page: { current: 1, size: pageSize, total: 0 } };
  }
}

/**
 * 批量获取多个博主的视频
 * @param {Array} bloggers - 博主列表 [{uid, name}]
 * @param {number} videosPerBlogger - 每个博主获取的视频数量
 */
export async function batchGetBloggerVideos(bloggers, videosPerBlogger = 10) {
  const allVideos = [];

  console.log(`\n开始批量获取 ${bloggers.length} 个博主的视频...`);

  for (let i = 0; i < bloggers.length; i++) {
    const blogger = bloggers[i];
    console.log(`\n[${i + 1}/${bloggers.length}] ${blogger.name} (UID: ${blogger.uid})`);
    console.log(`  粉丝数: ${blogger.fans?.toLocaleString() || '未知'}`);

    try {
      const videos = await getAllUserVideos(blogger.uid, Math.ceil(videosPerBlogger / 30));

      if (videos.length > 0) {
        const limitedVideos = videos.slice(0, videosPerBlogger);
        allVideos.push(...limitedVideos);
        console.log(`  ✓ 获取 ${limitedVideos.length} 个视频`);
      } else {
        console.log(`  ⚠ 未获取到视频`);
      }

      // 延迟避免请求过快
      await delay(2000);
    } catch (error) {
      console.error(`  ✗ 获取失败: ${error.message}`);
    }
  }

  console.log(`\n批量获取完成！共 ${allVideos.length} 个视频`);
  return allVideos;
}
