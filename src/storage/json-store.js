import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '../../data');

// 确保数据目录存在
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// 通用 JSON 读写函数
function readJSON(filename) {
  const filepath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filepath)) {
    return {};
  }
  const content = fs.readFileSync(filepath, 'utf-8');
  return JSON.parse(content || '{}');
}

function writeJSON(filename, data) {
  const filepath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8');
}

// ==================== 博主管理 ====================
export function getBloggers() {
  return readJSON('bloggers.json');
}

export function addBlogger(uid, name) {
  const bloggers = getBloggers();
  bloggers[uid] = { uid, name, addedAt: new Date().toISOString() };
  writeJSON('bloggers.json', bloggers);
  return bloggers[uid];
}

export function removeBlogger(uid) {
  const bloggers = getBloggers();
  if (bloggers[uid]) {
    delete bloggers[uid];
    writeJSON('bloggers.json', bloggers);
    return true;
  }
  return false;
}

export function getBlogger(uid) {
  const bloggers = getBloggers();
  return bloggers[uid] || null;
}

// ==================== 视频管理 ====================
export function getVideos() {
  return readJSON('videos.json');
}

export function getVideo(bvid) {
  const videos = getVideos();
  return videos[bvid] || null;
}

export function saveVideo(videoData) {
  const videos = getVideos();
  const bvid = videoData.bvid;

  // 如果视频已存在，保留 parsed 状态
  if (videos[bvid]) {
    videoData.parsed = videos[bvid].parsed;
  } else {
    videoData.parsed = false;
  }

  videos[bvid] = {
    ...videoData,
    updatedAt: new Date().toISOString()
  };
  writeJSON('videos.json', videos);
  return videos[bvid];
}

export function saveVideos(videoList) {
  const videos = getVideos();
  let newCount = 0;
  for (const video of videoList) {
    const bvid = video.bvid;
    if (!videos[bvid]) {
      videos[bvid] = {
        ...video,
        parsed: false,
        updatedAt: new Date().toISOString()
      };
      newCount++;
    }
  }
  writeJSON('videos.json', videos);
  return newCount;
}

export function markVideoParsed(bvid, parsed = true) {
  const videos = getVideos();
  if (videos[bvid]) {
    videos[bvid].parsed = parsed;
    videos[bvid].updatedAt = new Date().toISOString();
    writeJSON('videos.json', videos);
    return true;
  }
  return false;
}

export function getUnparsedVideos() {
  const videos = getVideos();
  return Object.values(videos).filter(v => !v.parsed);
}

// ==================== 餐厅管理 ====================
export function getRestaurants() {
  return readJSON('restaurants.json');
}

export function getRestaurant(id) {
  const restaurants = getRestaurants();
  return restaurants[id] || null;
}

export function saveRestaurant(restaurantData) {
  const restaurants = getRestaurants();

  // 生成唯一 ID（店名 + 城市）
  const id = restaurantData.id || generateRestaurantId(restaurantData.name, restaurantData.city);

  restaurants[id] = {
    id,
    ...restaurantData,
    createdAt: restaurants[id]?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  writeJSON('restaurants.json', restaurants);
  return restaurants[id];
}

export function searchRestaurants(keyword) {
  const restaurants = getRestaurants();
  const lowerKeyword = keyword.toLowerCase();

  return Object.values(restaurants).filter(r => {
    return (
      r.name?.toLowerCase().includes(lowerKeyword) ||
      r.city?.toLowerCase().includes(lowerKeyword) ||
      r.address?.toLowerCase().includes(lowerKeyword) ||
      r.summary?.toLowerCase().includes(lowerKeyword)
    );
  });
}

export function getRestaurantsByCity(city) {
  const restaurants = getRestaurants();
  return Object.values(restaurants).filter(r => r.city === city);
}

// ==================== 辅助函数 ====================
function generateRestaurantId(name, city) {
  const base = `${name}_${city || 'unknown'}`;
  // 简单的 hash，避免特殊字符
  return base.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_').substring(0, 50);
}

// 获取统计信息
export function getStats() {
  const bloggers = getBloggers();
  const videos = getVideos();
  const restaurants = getRestaurants();

  const videoList = Object.values(videos);
  const unparsedCount = videoList.filter(v => !v.parsed).length;

  return {
    bloggerCount: Object.keys(bloggers).length,
    videoCount: videoList.length,
    unparsedVideoCount: unparsedCount,
    parsedVideoCount: videoList.length - unparsedCount,
    restaurantCount: Object.keys(restaurants).length
  };
}
