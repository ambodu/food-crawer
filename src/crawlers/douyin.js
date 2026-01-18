import axios from 'axios';

/**
 * 抖音爬虫模块
 *
 * 注意：抖音的API需要授权和签名，直接爬取会受到严格限制
 * 建议使用以下方式：
 * 1. 申请抖音开放平台API权限
 * 2. 使用第三方API服务（如TikHub）
 * 3. 手动收集数据
 */

const DEFAULT_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Referer': 'https://www.douyin.com/'
};

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 抖音博主数据结构（示例）
 * 由于API限制，这里提供数据结构供手动录入或第三方API使用
 */
export function createDouyinBlogger(data) {
  return {
    platform: 'douyin',
    uid: data.uid || data.sec_uid,
    name: data.nickname || data.name,
    fans: data.follower_count || data.fans,
    avatar: data.avatar_url || data.avatar,
    signature: data.signature || data.sign,
    videos: data.aweme_count || data.videos || 0,
    likes: data.total_favorited || data.likes || 0,
    verified: data.verification_type || 0
  };
}

/**
 * 抖音视频数据结构
 */
export function createDouyinVideo(data) {
  return {
    platform: 'douyin',
    awemeId: data.aweme_id || data.id,
    title: data.desc || data.title,
    blogger: {
      uid: data.author?.sec_uid || data.blogger?.uid,
      name: data.author?.nickname || data.blogger?.name
    },
    cover: data.video?.cover || data.cover,
    playCount: data.statistics?.play_count || data.playCount || 0,
    likeCount: data.statistics?.digg_count || data.likeCount || 0,
    commentCount: data.statistics?.comment_count || data.commentCount || 0,
    shareCount: data.statistics?.share_count || data.shareCount || 0,
    createTime: data.create_time || data.createTime,
    url: data.share_url || `https://www.douyin.com/video/${data.aweme_id}`,
    // 探店相关信息
    poi: data.poi_info ? {
      name: data.poi_info.poi_name,
      address: data.poi_info.address,
      city: data.poi_info.city_name
    } : null
  };
}

/**
 * 手动录入的热门美食探店博主列表（抖音）
 * 这些是公开的知名博主，可以作为起点
 */
export const POPULAR_DOUYIN_FOOD_BLOGGERS = [
  { name: '浪胃仙', fans: 5000000, note: '大胃王、美食探店' },
  { name: '朵一', fans: 3000000, note: '美食探店' },
  { name: '大LOGO吃垮北京', fans: 2500000, note: '北京美食探店' },
  { name: '密子君', fans: 4000000, note: '大胃王、美食' },
  { name: '麻辣德子', fans: 3500000, note: '四川美食' }
];

/**
 * 从抖音分享链接提取视频ID
 */
export function extractDouyinVideoId(url) {
  // 支持多种抖音链接格式
  const patterns = [
    /video\/(\d+)/,
    /\/(\d{19})/,
    /aweme\/detail\/(\d+)/
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/**
 * 导出抖音博主数据模板
 */
export function generateDouyinTemplate() {
  return {
    instructions: '抖音数据收集指南',
    methods: [
      '1. 在抖音APP中搜索"美食探店"等关键词',
      '2. 筛选粉丝100万以上的博主',
      '3. 记录博主主页信息',
      '4. 查看最近的探店视频',
      '5. 记录视频中的餐厅位置、价格等信息'
    ],
    template: {
      blogger: {
        name: '博主名称',
        uid: '抖音号或UID',
        fans: 1000000,
        signature: '个人简介'
      },
      videos: [
        {
          title: '视频标题',
          url: '视频链接',
          restaurant: {
            name: '餐厅名称',
            city: '城市',
            address: '详细地址',
            pricePerPerson: 100,
            summary: '简要总结'
          }
        }
      ]
    }
  };
}

console.log('抖音爬虫模块已加载');
console.log('提示：由于API限制，建议使用手动收集或申请官方API权限');
