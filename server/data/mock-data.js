/**
 * Mock数据 - 定义了爬虫需要采集的所有数据字段
 * 数据结构与"一顿"小程序效果对应
 */

module.exports = {
  /**
   * UP主/博主数据
   * 来源: B站UP主主页
   */
  bloggers: [
    {
      id: "blogger_001",
      name: "盗月社食遇记",
      avatar: "https://example.com/avatar/daoyueshe.jpg",
      bilibili_uid: "324917127",
      bilibili_fans: 8100000,        // B站粉丝数: 810万
      closure_rate: 2,                // 探店倒闭率: 2%
      cities: ["上海", "北京", "天津"], // 探店足迹城市
      is_pinned: false,
      is_blocked: false
    },
    {
      id: "blogger_002",
      name: "小紧张的虫虫",
      avatar: "https://example.com/avatar/xiaojinzhang.jpg",
      bilibili_uid: "123456789",
      bilibili_fans: 4860000,        // 486万
      closure_rate: 2,
      cities: ["杭州", "香港", "沈阳"],
      is_pinned: false,
      is_blocked: false
    },
    {
      id: "blogger_003",
      name: "二喵的饭",
      avatar: "https://example.com/avatar/ermiao.jpg",
      bilibili_uid: "234567890",
      bilibili_fans: 4770000,        // 477万
      closure_rate: 0,
      cities: ["南京", "延边", "佛山"],
      is_pinned: false,
      is_blocked: false
    },
    {
      id: "blogger_004",
      name: "食贫道",
      avatar: "https://example.com/avatar/shipindao.jpg",
      bilibili_uid: "345678901",
      bilibili_fans: 4650000,        // 465万
      closure_rate: 2,
      cities: ["北京", "开封", "泉州"],
      is_pinned: false,
      is_blocked: false
    },
    {
      id: "blogger_005",
      name: "大祥哥来了",
      avatar: "https://example.com/avatar/daxiangge.jpg",
      bilibili_uid: "456789012",
      bilibili_fans: 4580000,        // 458万
      closure_rate: 8,
      cities: ["北京", "上海"],
      is_pinned: false,
      is_blocked: false
    },
    {
      id: "blogger_006",
      name: "转生成为毛毛",
      avatar: "https://example.com/avatar/maomao.jpg",
      bilibili_uid: "567890123",
      bilibili_fans: 910000,
      closure_rate: 3,
      cities: ["抚顺", "沈阳", "大连"],
      is_pinned: false,
      is_blocked: false
    }
  ],

  /**
   * 店铺数据
   * 来源: 大众点评/高德地图/视频描述解析
   */
  shops: [
    {
      id: "shop_001",
      name: "深圳曼格",
      logo: "https://example.com/shop/mange.jpg",
      category: "海鲜自助",
      price_per_person: 246,
      city: "深圳",
      address: "深圳市龙华区某某路123号",
      latitude: 22.6417,
      longitude: 114.0236,
      phone: "0755-12345678",
      dianping_url: "https://www.dianping.com/shop/123456"
    },
    {
      id: "shop_002",
      name: "深圳渔船汇",
      logo: "https://example.com/shop/yuchuanhui.jpg",
      category: "海鲜自助",
      price_per_person: 288,
      city: "深圳",
      address: "深圳市某区某路456号",
      latitude: 22.5500,
      longitude: 114.1000,
      phone: "0755-87654321",
      dianping_url: "https://www.dianping.com/shop/234567"
    },
    {
      id: "shop_003",
      name: "鲜羊涮肉",
      logo: "https://example.com/shop/xianyang.jpg",
      category: "老北京火锅",
      price_per_person: 37,
      city: "抚顺",
      address: "抚顺 新抚街十一道街10委31组",
      latitude: 41.8674,
      longitude: 123.9570,
      phone: "024-12345678",
      dianping_url: "https://www.dianping.com/shop/345678"
    },
    {
      id: "shop_004",
      name: "东北18元海鲜锅",
      logo: "https://example.com/shop/dongbei.jpg",
      category: "东北菜",
      price_per_person: 37,
      city: "抚顺",
      address: "辽宁省抚顺市某区",
      latitude: 41.8800,
      longitude: 123.9600,
      phone: "024-87654321",
      dianping_url: "https://www.dianping.com/shop/456789"
    },
    {
      id: "shop_005",
      name: "东北16元不限时自助餐",
      logo: "https://example.com/shop/zizhu.jpg",
      category: "自助餐",
      price_per_person: 16,
      city: "沈阳",
      address: "沈阳市某区某路",
      latitude: 41.8057,
      longitude: 123.4315,
      phone: null,
      dianping_url: null
    },
    {
      id: "shop_006",
      name: "东来哥创客食堂自助盒饭",
      logo: "https://example.com/shop/donglaige.jpg",
      category: "自助餐",
      price_per_person: null,
      city: "沈阳",
      address: "沈阳市2303公里处",
      latitude: 41.8100,
      longitude: 123.4400,
      phone: null,
      dianping_url: null
    },
    {
      id: "shop_007",
      name: "千净饭堂",
      logo: "https://example.com/shop/qianjing.jpg",
      category: "自助餐",
      price_per_person: 6,
      city: "广州",
      address: "广州市某区某路",
      latitude: 23.1291,
      longitude: 113.2644,
      phone: null,
      dianping_url: null
    },
    {
      id: "shop_008",
      name: "乔义餐馆 Shamwaa African",
      logo: "https://example.com/shop/qiaoyi.jpg",
      category: "非洲自助餐",
      price_per_person: 88,
      city: "广州",
      address: "广州市某区100公里处",
      latitude: 23.1300,
      longitude: 113.2700,
      phone: null,
      dianping_url: null
    },
    {
      id: "shop_009",
      name: "广州超流水系甜品",
      logo: "https://example.com/shop/tianpin.jpg",
      category: "甜品",
      price_per_person: null,
      city: "广州",
      address: "广州市某区91.8公里处",
      latitude: 23.1250,
      longitude: 113.2600,
      phone: null,
      dianping_url: null
    },
    {
      id: "shop_010",
      name: "Shiopon(西库梦中心店)",
      logo: "https://example.com/shop/shiopon.jpg",
      category: "盐面包",
      price_per_person: 30,
      city: "上海",
      address: "上海市1201.1公里处",
      latitude: 31.2304,
      longitude: 121.4737,
      phone: null,
      dianping_url: null
    }
  ],

  /**
   * 帖子/探店视频数据
   * 来源: B站视频列表
   */
  posts: [
    {
      id: "post_001",
      blogger_id: "blogger_001",
      shop_id: "shop_001",
      title: "深圳曼格 260元活海鲜榴莲自助",
      cover_image: "https://example.com/cover/001.jpg",
      bv_id: "BV1xx411x123",
      video_url: "https://www.bilibili.com/video/BV1xx411x123",
      publish_date: "2025-10-28",
      likes: 778,
      views: 120000,
      shares: 156
    },
    {
      id: "post_002",
      blogger_id: "blogger_001",
      shop_id: "shop_002",
      title: "深圳渔船汇放题 288元海鲜自助",
      cover_image: "https://example.com/cover/002.jpg",
      bv_id: "BV1xx411x124",
      video_url: "https://www.bilibili.com/video/BV1xx411x124",
      publish_date: "2025-06-03",
      likes: 1200,
      views: 210000,
      shares: 89
    },
    {
      id: "post_003",
      blogger_id: "blogger_006",
      shop_id: "shop_003",
      title: "东北18元海鲜锅 这价格是疯了吗?",
      cover_image: "https://example.com/cover/003.jpg",
      bv_id: "BV1k8vZBDEKX",
      video_url: "https://www.bilibili.com/video/BV1k8vZBDEKX",
      publish_date: "2026-01-02",
      likes: 91000,
      views: 5800000,
      shares: 12300
    },
    {
      id: "post_004",
      blogger_id: "blogger_006",
      shop_id: "shop_005",
      title: "东北16元不限时自助餐 螃蟹海鲜随便吃!",
      cover_image: "https://example.com/cover/004.jpg",
      bv_id: "BV1xx411x125",
      video_url: "https://www.bilibili.com/video/BV1xx411x125",
      publish_date: "2025-12-12",
      likes: 58000,
      views: 3200000,
      shares: 8900
    },
    {
      id: "post_005",
      blogger_id: "blogger_006",
      shop_id: "shop_007",
      title: "广州6元自助餐 这完全是在做慈善?",
      cover_image: "https://example.com/cover/005.jpg",
      bv_id: "BV1xx411x126",
      video_url: "https://www.bilibili.com/video/BV1xx411x126",
      publish_date: "2025-12-25",
      likes: 82000,
      views: 4500000,
      shares: 15600
    },
    {
      id: "post_006",
      blogger_id: "blogger_006",
      shop_id: "shop_008",
      title: "广州黑人人区非洲自助餐 在中国的黑人为啥没有去非洲吃有钱?",
      cover_image: "https://example.com/cover/006.jpg",
      bv_id: "BV1xx411x127",
      video_url: "https://www.bilibili.com/video/BV1xx411x127",
      publish_date: "2025-12-25",
      likes: 11000,
      views: 980000,
      shares: 2300
    },
    {
      id: "post_007",
      blogger_id: "blogger_004",
      shop_id: "shop_004",
      title: "宝藏小吃 脆肉冒北",
      cover_image: "https://example.com/cover/007.jpg",
      bv_id: "BV1xx411x128",
      video_url: "https://www.bilibili.com/video/BV1xx411x128",
      publish_date: "2025-12-30",
      likes: 19000,
      views: 1200000,
      shares: 4500
    },
    {
      id: "post_008",
      blogger_id: "blogger_003",
      shop_id: "shop_009",
      title: "广州超流水系甜品 不要太充电!",
      cover_image: "https://example.com/cover/008.jpg",
      bv_id: "BV1xx411x129",
      video_url: "https://www.bilibili.com/video/BV1xx411x129",
      publish_date: "2025-12-14",
      likes: 6700,
      views: 890000,
      shares: 1200
    },
    {
      id: "post_009",
      blogger_id: "blogger_002",
      shop_id: "shop_010",
      title: "今日消费150元~上海盐面包大测评!",
      cover_image: "https://example.com/cover/009.jpg",
      bv_id: "BV1xx411x130",
      video_url: "https://www.bilibili.com/video/BV1xx411x130",
      publish_date: "2025-12-14",
      likes: 7600,
      views: 1100000,
      shares: 890
    }
  ]
};
