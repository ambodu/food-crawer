// Mock数据服务 - 基于实际爬取的数据
export default {
  // 城市列表数据
  cities: [
    { name: '北京', nameEn: 'Beijing', count: 35, icon: '🏛️' },
    { name: '重庆', nameEn: 'Chongqing', count: 34, icon: '🌶️' },
    { name: '上海', nameEn: 'Shanghai', count: 34, icon: '🏙️' },
    { name: '天津', nameEn: 'Tianjin', count: 29, icon: '🥟' },
    { name: '成都', nameEn: 'Chengdu', count: 19, icon: '🐼' },
    { name: '西安', nameEn: "Xi'an", count: 9, icon: '🏺' },
    { name: '广州', nameEn: 'Guangzhou', count: 6, icon: '🥢' },
    { name: '杭州', nameEn: 'Hangzhou', count: 5, icon: '🍵' }
  ],

  // 菜系列表数据
  cuisines: [
    { name: '自助餐', nameEn: 'Buffet', count: 127, icon: '🍽️', color: '#FF6B6B' },
    { name: '火锅', nameEn: 'Hot Pot', count: 106, icon: '🍲', color: '#FF8C42' },
    { name: '烧烤', nameEn: 'BBQ', count: 25, icon: '�串', color: '#FFA07A' },
    { name: '海鲜', nameEn: 'Seafood', count: 10, icon: '🦞', color: '#4ECDC4' },
    { name: '西餐', nameEn: 'Western', count: 4, icon: '🍝', color: '#95E1D3' },
    { name: '川菜', nameEn: 'Sichuan', count: 2, icon: '🌶️', color: '#F38181' },
    { name: '日本料理', nameEn: 'Japanese', count: 2, icon: '🍣', color: '#AA96DA' },
    { name: '粤菜', nameEn: 'Cantonese', count: 1, icon: '🥘', color: '#FCBAD3' }
  ],

  // 热门博主数据
  bloggers: [
    { uid: '6087825', name: '密子君', fans: 1500000, videos: 81, avatar: '' },
    { uid: '216623621', name: '橙飞一下', fans: 980000, videos: 74, avatar: '' },
    { uid: '227107602', name: '王师傅和小毛毛', fans: 850000, videos: 63, avatar: '' },
    { uid: '393988396', name: 'Nick日本美食探店', fans: 720000, videos: 30, avatar: '' },
    { uid: '196356191', name: 'HOLA小测佬', fans: 650000, videos: 30, avatar: '' }
  ],

  // 示例餐厅数据
  restaurants: [
    {
      id: 1,
      name: '海底捞火锅',
      nameEn: 'Haidilao Hot Pot',
      city: '北京',
      cityEn: 'Beijing',
      cuisine: ['火锅'],
      priceRange: '100-200元',
      address: '北京市朝阳区三里屯',
      rating: 4.8,
      videoCount: 5
    }
  ]
}
