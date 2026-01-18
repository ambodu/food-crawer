/**
 * 数据转换脚本
 * 将爬虫采集的真实数据转换为API所需格式
 */

const fs = require('fs');
const path = require('path');

// 读取爬虫数据
const videosPath = path.join(__dirname, '../../data/videos.json');
const bloggersPath = path.join(__dirname, '../../data/bloggers.json');
const outputPath = path.join(__dirname, '../data/real-data.js');

console.log('开始读取爬虫数据...');

// 读取视频数据
const videosData = JSON.parse(fs.readFileSync(videosPath, 'utf8'));
const bloggersData = JSON.parse(fs.readFileSync(bloggersPath, 'utf8'));

console.log(`读取到 ${Object.keys(videosData).length} 个视频`);
console.log(`读取到 ${Object.keys(bloggersData).length} 个博主`);

// 转换博主数据
const bloggers = Object.values(bloggersData).map((blogger, index) => ({
  id: `blogger_${blogger.uid}`,
  name: blogger.name,
  avatar: `https://i2.hdslb.com/face/${blogger.uid}.jpg`, // B站头像URL格式
  bilibili_uid: blogger.uid,
  bilibili_fans: 0, // 爬虫数据中暂无，需要后续补充
  closure_rate: 0,  // 爬虫数据中暂无，需要后续补充
  cities: [],       // 爬虫数据中暂无，需要后续补充
  is_pinned: false,
  is_blocked: false
}));

// 转换视频数据为帖子
const posts = Object.values(videosData).map((video, index) => {
  const postId = `post_${video.bvid}`;
  const bloggerId = `blogger_${video.blogger.uid}`;

  return {
    id: postId,
    blogger_id: bloggerId,
    shop_id: null, // 店铺信息需要从视频标题中AI解析，暂时为空
    title: video.title,
    cover_image: video.pic,
    bv_id: video.bvid,
    video_url: video.url,
    publish_date: video.pubDate,
    likes: 0,  // 爬虫数据中暂无
    views: video.playCount,
    shares: 0, // 爬虫数据中暂无
    comments: video.commentCount,
    duration: video.duration,
    description: video.description || ''
  };
});

// 店铺数据暂时为空
const shops = [];

// 生成输出数据
const output = {
  bloggers,
  shops,
  posts
};

// 写入文件
const fileContent = `/**
 * 真实数据 - 从爬虫采集的数据转换而来
 * 生成时间: ${new Date().toISOString()}
 * 数据统计:
 *   - 博主: ${bloggers.length} 个
 *   - 视频: ${posts.length} 个
 *   - 店铺: ${shops.length} 个
 */

module.exports = ${JSON.stringify(output, null, 2)};
`;

fs.writeFileSync(outputPath, fileContent, 'utf8');

console.log('\n数据转换完成!');
console.log(`输出文件: ${outputPath}`);
console.log(`\n统计信息:`);
console.log(`  - 博主: ${bloggers.length} 个`);
console.log(`  - 视频: ${posts.length} 个`);
console.log(`  - 店铺: ${shops.length} 个`);

// 显示部分示例数据
console.log('\n博主示例 (前3个):');
bloggers.slice(0, 3).forEach(b => {
  console.log(`  - ${b.name} (UID: ${b.bilibili_uid})`);
});

console.log('\n视频示例 (前3个):');
posts.slice(0, 3).forEach(p => {
  console.log(`  - ${p.title} (${p.views} 播放)`);
});
