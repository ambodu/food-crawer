/**
 * AI视频内容分析模块
 * 用于自动提取美食探店视频中的关键信息
 */

/**
 * 生成AI分析提示词
 * @param {Object} video - 视频信息
 */
export function generateAnalysisPrompt(video) {
  return `请分析这个美食探店视频并提取以下信息：

视频标题: ${video.title}
博主: ${video.blogger?.name || '未知'}
视频链接: ${video.url}
视频简介: ${video.description || '无'}

请提取以下信息（如果视频中没有提到某项信息，请填写null）：

{
  "restaurant": {
    "name": "餐厅名称",
    "city": "城市",
    "district": "区域/商圈",
    "address": "详细地址",
    "pricePerPerson": 人均价格（数字）,
    "cuisine": "菜系类型（如：火锅、日料、自助餐等）",
    "rating": 博主评分（1-5星）,
    "highlights": ["特色菜品1", "特色菜品2"],
    "summary": "100字以内的总结"
  },
  "videoInfo": {
    "hasLocation": true/false,
    "hasPrice": true/false,
    "isExploration": true/false
  }
}

请直接返回JSON格式，不要添加其他说明文字。`;
}

/**
 * 批量生成分析提示词
 * @param {Array} videos - 视频列表
 */
export function generateBatchAnalysisPrompt(videos) {
  const videoList = videos.slice(0, 5).map((v, i) =>
    `${i + 1}. [${v.bvid}] ${v.title}\n   博主: ${v.blogger?.name}\n   链接: ${v.url}`
  ).join('\n\n');

  return `我有以下${videos.length}个美食探店视频需要分析，请帮我提取每个视频的餐厅信息：

${videoList}

${videos.length > 5 ? `\n... 还有 ${videos.length - 5} 个视频\n` : ''}

对于每个视频，请提取：
- 餐厅名称
- 位置（城市、地址）
- 人均价格
- 菜系类型
- 特色菜品
- 简要总结

请按照以下JSON格式返回：
[
  {
    "bvid": "视频BV号",
    "restaurant": {
      "name": "餐厅名称",
      "city": "城市",
      "address": "地址",
      "pricePerPerson": 价格,
      "cuisine": "菜系",
      "highlights": ["特色1", "特色2"],
      "summary": "总结"
    }
  }
]`;
}
