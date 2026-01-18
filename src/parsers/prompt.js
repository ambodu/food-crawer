/**
 * 生成用于 Claude 解析视频的提示词
 */

/**
 * 生成解析提示词
 * @param {string} videoUrl - 视频URL
 * @param {object} videoInfo - 视频基础信息（可选）
 */
export function generateParsePrompt(videoUrl, videoInfo = null) {
  let prompt = `请帮我解析这个美食探店视频，提取餐厅信息：

视频链接：${videoUrl}
`;

  if (videoInfo) {
    prompt += `
视频标题：${videoInfo.title || '未知'}
发布日期：${videoInfo.pubDate || '未知'}
博主：${videoInfo.blogger?.name || '未知'}
`;
  }

  prompt += `
请提取以下信息，并以 JSON 格式返回：

{
  "name": "餐厅名称",
  "address": "详细地址",
  "city": "城市",
  "pricePerPerson": 人均价格（数字）,
  "recommended": ["推荐菜品1", "推荐菜品2"],
  "notRecommended": ["不推荐的1", "不推荐的2"],
  "summary": "一句话总结",
  "rating": 评分（1-5，博主推荐程度）
}

注意：
1. 如果视频中没有明确提到某项信息，对应字段填 null
2. 推荐和不推荐要根据博主的评价来判断
3. 评分根据博主的整体态度来判断：1=不推荐 2=一般 3=还行 4=推荐 5=强烈推荐
4. 只返回 JSON，不要其他说明文字`;

  return prompt;
}

/**
 * 生成用于交互式输入的提示信息
 */
export function getInputPrompt() {
  return `
请输入从 Claude 获取的餐厅 JSON 数据：
（支持多行输入，输入完成后按两次回车确认）

格式示例：
{
  "name": "店名",
  "address": "地址",
  "city": "城市",
  "pricePerPerson": 60,
  "recommended": ["推荐1", "推荐2"],
  "notRecommended": ["不推荐1"],
  "summary": "总结",
  "rating": 4
}
`;
}

/**
 * 验证并解析用户输入的 JSON
 * @param {string} input - 用户输入的 JSON 字符串
 */
export function parseRestaurantInput(input) {
  try {
    // 尝试提取 JSON（处理可能包含的其他文本）
    const jsonMatch = input.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { success: false, error: '未找到有效的 JSON 数据' };
    }

    const data = JSON.parse(jsonMatch[0]);

    // 验证必填字段
    if (!data.name) {
      return { success: false, error: '缺少必填字段: name（餐厅名称）' };
    }

    // 规范化数据
    const restaurant = {
      name: data.name,
      address: data.address || null,
      city: data.city || null,
      pricePerPerson: typeof data.pricePerPerson === 'number' ? data.pricePerPerson : null,
      recommended: Array.isArray(data.recommended) ? data.recommended : [],
      notRecommended: Array.isArray(data.notRecommended) ? data.notRecommended : [],
      summary: data.summary || null,
      rating: typeof data.rating === 'number' && data.rating >= 1 && data.rating <= 5 ? data.rating : null
    };

    return { success: true, data: restaurant };
  } catch (e) {
    return { success: false, error: `JSON 解析错误: ${e.message}` };
  }
}

/**
 * 格式化餐厅信息用于显示
 * @param {object} restaurant - 餐厅数据
 */
export function formatRestaurantDisplay(restaurant) {
  const stars = restaurant.rating ? '★'.repeat(restaurant.rating) + '☆'.repeat(5 - restaurant.rating) : '未评分';

  let output = `
┌─────────────────────────────────────────
│ ${restaurant.name}
├─────────────────────────────────────────
│ 地址: ${restaurant.address || '未知'}
│ 城市: ${restaurant.city || '未知'}
│ 人均: ${restaurant.pricePerPerson ? `¥${restaurant.pricePerPerson}` : '未知'}
│ 评分: ${stars}
│
│ 推荐: ${restaurant.recommended?.length ? restaurant.recommended.join('、') : '无'}
│ 避雷: ${restaurant.notRecommended?.length ? restaurant.notRecommended.join('、') : '无'}
│
│ 总结: ${restaurant.summary || '无'}
│
│ 来源: ${restaurant.blogger || '未知'} - ${restaurant.sourceVideo || '未知'}
└─────────────────────────────────────────
`;
  return output;
}
