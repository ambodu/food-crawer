import axios from 'axios';

const BASE_URL = 'https://api.bilibili.com';

const DEFAULT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'Referer': 'https://www.bilibili.com',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
};

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 搜索美食相关的UP主
 * @param {string} keyword - 搜索关键词
 * @param {number} minFans - 最低粉丝数（默认100万）
 * @param {number} maxPages - 最大搜索页数
 */
export async function searchFoodBloggers(keyword, minFans = 1000000, maxPages = 10) {
  const bloggers = new Map();

  console.log(`\n搜索关键词: "${keyword}" (最低粉丝: ${minFans.toLocaleString()})`);

  for (let page = 1; page <= maxPages; page++) {
    try {
      await delay(2000); // 避免请求过快

      const response = await axios.get(`${BASE_URL}/x/web-interface/search/type`, {
        params: {
          search_type: 'bili_user',
          keyword,
          page,
          page_size: 50,
          order: 'fans'
        },
        headers: DEFAULT_HEADERS
      });

      if (response.data.code === 0 && response.data.data?.result) {
        const users = response.data.data.result;

        if (users.length === 0) break;

        let addedCount = 0;
        for (const user of users) {
          const fans = user.fans || 0;

          // 过滤粉丝数
          if (fans >= minFans) {
            const uid = String(user.mid);
            if (!bloggers.has(uid)) {
              bloggers.set(uid, {
                uid,
                name: user.uname,
                fans,
                face: user.upic,
                sign: user.usign,
                videos: user.videos || 0,
                level: user.level,
                officialVerify: user.official_verify?.type || -1,
                keyword // 记录通过哪个关键词找到的
              });
              addedCount++;
            }
          }
        }

        console.log(`  第 ${page} 页: 找到 ${addedCount} 个符合条件的博主 (累计: ${bloggers.size})`);

        // 如果这一页没有符合条件的博主，可能后面也没有了
        if (addedCount === 0 && page > 3) {
          break;
        }
      } else {
        console.log(`  第 ${page} 页: 请求失败或无数据`);
        break;
      }
    } catch (error) {
      console.error(`  第 ${page} 页出错:`, error.message);
      break;
    }
  }

  return Array.from(bloggers.values());
}

/**
 * 批量搜索多个关键词，发现美食博主
 * @param {number} minFans - 最低粉丝数
 * @param {number} targetCount - 目标博主数量
 */
export async function discoverFoodBloggers(minFans = 1000000, targetCount = 50) {
  const keywords = [
    '美食探店',
    '探店',
    '美食测评',
    '吃播',
    '大胃王',
    '火锅探店',
    '自助餐探店',
    '日料探店',
    '烧烤探店',
    '美食vlog',
    '美食推荐',
    '餐厅测评',
    '美食打卡',
    '网红餐厅',
    '美食博主'
  ];

  const allBloggers = new Map();

  console.log(`\n开始发现美食博主 (目标: ${targetCount}个, 最低粉丝: ${minFans.toLocaleString()})`);
  console.log('='.repeat(60));

  for (const keyword of keywords) {
    if (allBloggers.size >= targetCount) {
      console.log(`\n已达到目标数量 ${targetCount}，停止搜索`);
      break;
    }

    const bloggers = await searchFoodBloggers(keyword, minFans, 5);

    // 合并结果
    for (const blogger of bloggers) {
      if (!allBloggers.has(blogger.uid)) {
        allBloggers.set(blogger.uid, blogger);
      }
    }

    console.log(`  当前累计: ${allBloggers.size} 个博主\n`);
  }

  const result = Array.from(allBloggers.values())
    .sort((a, b) => b.fans - a.fans)
    .slice(0, targetCount);

  console.log('='.repeat(60));
  console.log(`\n发现完成！共找到 ${result.length} 个符合条件的美食博主\n`);

  return result;
}

/**
 * 获取博主的详细信息（包括粉丝数）
 */
export async function getBloggerDetail(uid) {
  try {
    const response = await axios.get(`${BASE_URL}/x/space/wbi/acc/info`, {
      params: { mid: uid },
      headers: DEFAULT_HEADERS
    });

    if (response.data.code === 0) {
      const data = response.data.data;
      return {
        uid: String(data.mid),
        name: data.name,
        face: data.face,
        sign: data.sign,
        fans: data.follower,
        level: data.level,
        officialVerify: data.official?.type || -1
      };
    }
    return null;
  } catch (error) {
    console.error(`获取博主详情失败 (UID: ${uid}):`, error.message);
    return null;
  }
}
