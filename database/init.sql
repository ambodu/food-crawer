-- 美食探店数据库初始化脚本
-- 版本: 1.0.0
-- 创建时间: 2026-01-18

-- ============================================
-- 1. 创建数据库
-- ============================================
CREATE DATABASE IF NOT EXISTS `food_explorer`
DEFAULT CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE `food_explorer`;

-- ============================================
-- 2. 创建核心表
-- ============================================

-- 2.1 博主表
CREATE TABLE IF NOT EXISTS `bloggers` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `uid` VARCHAR(50) NOT NULL COMMENT 'B站UID',
  `name` VARCHAR(100) NOT NULL COMMENT 'UP主名称',
  `avatar_url` VARCHAR(500) DEFAULT NULL COMMENT '头像URL',
  `avatar_local` VARCHAR(255) DEFAULT NULL COMMENT '本地头像路径',
  `fans_count` INT DEFAULT 0 COMMENT '粉丝数',
  `video_count` INT DEFAULT 0 COMMENT '视频总数',
  `description` TEXT DEFAULT NULL COMMENT '简介',
  `is_blocked` TINYINT(1) DEFAULT 0 COMMENT '是否屏蔽',
  `is_pinned` TINYINT(1) DEFAULT 0 COMMENT '是否置顶',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_uid` (`uid`),
  KEY `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='博主表';

-- 2.2 分类表
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL COMMENT '分类名称',
  `name_en` VARCHAR(50) DEFAULT NULL COMMENT '英文名称',
  `icon` VARCHAR(100) DEFAULT NULL COMMENT '图标',
  `sort_order` INT DEFAULT 0 COMMENT '排序',
  `video_count` INT DEFAULT 0 COMMENT '视频数量',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分类表';

-- 2.3 城市表
CREATE TABLE IF NOT EXISTS `cities` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL COMMENT '城市名称',
  `province` VARCHAR(50) DEFAULT NULL COMMENT '省份',
  `latitude` DECIMAL(10, 7) DEFAULT NULL COMMENT '中心纬度',
  `longitude` DECIMAL(10, 7) DEFAULT NULL COMMENT '中心经度',
  `video_count` INT DEFAULT 0 COMMENT '视频数量',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='城市表';

-- 2.4 店铺表
CREATE TABLE IF NOT EXISTS `shops` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(200) NOT NULL COMMENT '店铺名称',
  `logo_url` VARCHAR(500) DEFAULT NULL COMMENT 'Logo URL',
  `logo_local` VARCHAR(255) DEFAULT NULL COMMENT '本地Logo路径',
  `category_id` INT DEFAULT NULL COMMENT '分类ID',
  `city_id` INT DEFAULT NULL COMMENT '城市ID',
  `address` VARCHAR(500) DEFAULT NULL COMMENT '详细地址',
  `latitude` DECIMAL(10, 7) DEFAULT NULL COMMENT '纬度',
  `longitude` DECIMAL(10, 7) DEFAULT NULL COMMENT '经度',
  `price_per_person` DECIMAL(10, 2) DEFAULT NULL COMMENT '人均价格',
  `phone` VARCHAR(20) DEFAULT NULL COMMENT '电话',
  `business_hours` VARCHAR(200) DEFAULT NULL COMMENT '营业时间',
  `dianping_url` VARCHAR(500) DEFAULT NULL COMMENT '大众点评链接',
  `rating` DECIMAL(3, 1) DEFAULT NULL COMMENT '评分(0-5)',
  `tags` VARCHAR(500) DEFAULT NULL COMMENT '标签(JSON数组)',
  `is_closed` TINYINT(1) DEFAULT 0 COMMENT '是否已倒闭',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_name` (`name`),
  KEY `idx_category_id` (`category_id`),
  KEY `idx_city_id` (`city_id`),
  KEY `idx_location` (`latitude`, `longitude`),
  CONSTRAINT `fk_shops_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_shops_city` FOREIGN KEY (`city_id`) REFERENCES `cities` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='店铺表';

-- 2.5 视频表
CREATE TABLE IF NOT EXISTS `videos` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `bvid` VARCHAR(20) NOT NULL COMMENT 'B站BV号',
  `aid` BIGINT DEFAULT NULL COMMENT 'B站AV号',
  `blogger_id` BIGINT NOT NULL COMMENT '博主ID',
  `shop_id` BIGINT DEFAULT NULL COMMENT '店铺ID',
  `title` VARCHAR(500) NOT NULL COMMENT '视频标题',
  `description` TEXT DEFAULT NULL COMMENT '视频描述',
  `cover_url` VARCHAR(500) DEFAULT NULL COMMENT '封面URL',
  `cover_local` VARCHAR(255) DEFAULT NULL COMMENT '本地封面路径',
  `video_url` VARCHAR(500) DEFAULT NULL COMMENT '视频链接',
  `duration` VARCHAR(20) DEFAULT NULL COMMENT '时长(MM:SS)',
  `publish_date` DATE DEFAULT NULL COMMENT '发布日期',
  `play_count` INT DEFAULT 0 COMMENT '播放量',
  `comment_count` INT DEFAULT 0 COMMENT '评论数',
  `like_count` INT DEFAULT 0 COMMENT '点赞数',
  `share_count` INT DEFAULT 0 COMMENT '分享数',
  `coin_count` INT DEFAULT 0 COMMENT '投币数',
  `favorite_count` INT DEFAULT 0 COMMENT '收藏数',
  `parsed` TINYINT(1) DEFAULT 0 COMMENT '是否已解析店铺信息',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_bvid` (`bvid`),
  KEY `idx_blogger_id` (`blogger_id`),
  KEY `idx_shop_id` (`shop_id`),
  KEY `idx_publish_date` (`publish_date`),
  KEY `idx_play_count` (`play_count`),
  CONSTRAINT `fk_videos_blogger` FOREIGN KEY (`blogger_id`) REFERENCES `bloggers` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_videos_shop` FOREIGN KEY (`shop_id`) REFERENCES `shops` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='视频表';

-- 2.6 标签表
CREATE TABLE IF NOT EXISTS `tags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL COMMENT '标签名称',
  `type` VARCHAR(20) DEFAULT NULL COMMENT '标签类型(cuisine/price/style)',
  `video_count` INT DEFAULT 0 COMMENT '使用次数',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_name` (`name`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='标签表';

-- 2.7 视频标签关联表
CREATE TABLE IF NOT EXISTS `video_tags` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `video_id` BIGINT NOT NULL COMMENT '视频ID',
  `tag_id` INT NOT NULL COMMENT '标签ID',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_video_tag` (`video_id`, `tag_id`),
  KEY `idx_video_id` (`video_id`),
  KEY `idx_tag_id` (`tag_id`),
  CONSTRAINT `fk_video_tags_video` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_video_tags_tag` FOREIGN KEY (`tag_id`) REFERENCES `tags` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='视频标签关联表';

-- ============================================
-- 3. 创建扩展表（未来功能）
-- ============================================

-- 3.1 用户表
CREATE TABLE IF NOT EXISTS `users` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(50) NOT NULL COMMENT '用户名',
  `email` VARCHAR(100) NOT NULL COMMENT '邮箱',
  `password_hash` VARCHAR(255) NOT NULL COMMENT '密码哈希',
  `avatar` VARCHAR(255) DEFAULT NULL COMMENT '头像',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_username` (`username`),
  UNIQUE KEY `idx_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 3.2 用户收藏表
CREATE TABLE IF NOT EXISTS `user_favorites` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `video_id` BIGINT NOT NULL COMMENT '视频ID',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_user_video` (`user_id`, `video_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_video_id` (`video_id`),
  CONSTRAINT `fk_favorites_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_favorites_video` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户收藏表';

-- 3.3 浏览历史表
CREATE TABLE IF NOT EXISTS `user_history` (
  `id` BIGINT NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `video_id` BIGINT NOT NULL COMMENT '视频ID',
  `viewed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_video_id` (`video_id`),
  KEY `idx_viewed_at` (`viewed_at`),
  CONSTRAINT `fk_history_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_history_video` FOREIGN KEY (`video_id`) REFERENCES `videos` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='浏览历史表';

-- ============================================
-- 4. 插入初始数据
-- ============================================

-- 4.1 插入常见分类
INSERT INTO `categories` (`name`, `name_en`, `icon`, `sort_order`) VALUES
('火锅', 'hotpot', '🍲', 1),
('自助餐', 'buffet', '🍱', 2),
('烧烤', 'bbq', '🍢', 3),
('海鲜', 'seafood', '🦞', 4),
('日料', 'japanese', '🍣', 5),
('西餐', 'western', '🥩', 6),
('中餐', 'chinese', '🥘', 7),
('甜品', 'dessert', '🍰', 8),
('小吃', 'snack', '🌮', 9),
('其他', 'other', '🍴', 10)
ON DUPLICATE KEY UPDATE `name`=`name`;

-- 4.2 插入常见标签
INSERT INTO `tags` (`name`, `type`) VALUES
('性价比高', 'price'),
('奢华', 'price'),
('平价', 'price'),
('中档', 'price'),
('网红店', 'style'),
('老字号', 'style'),
('连锁品牌', 'style'),
('私房菜', 'style'),
('特色菜', 'cuisine'),
('川菜', 'cuisine'),
('粤菜', 'cuisine'),
('湘菜', 'cuisine'),
('东北菜', 'cuisine'),
('新疆菜', 'cuisine')
ON DUPLICATE KEY UPDATE `name`=`name`;

-- ============================================
-- 5. 创建视图（便于查询）
-- ============================================

-- 5.1 视频详情视图（包含关联信息）
CREATE OR REPLACE VIEW `v_video_details` AS
SELECT
  v.id,
  v.bvid,
  v.aid,
  v.title,
  v.description,
  v.cover_url,
  v.cover_local,
  v.video_url,
  v.duration,
  v.publish_date,
  v.play_count,
  v.comment_count,
  v.like_count,
  v.share_count,
  b.id AS blogger_id,
  b.uid AS blogger_uid,
  b.name AS blogger_name,
  b.avatar_url AS blogger_avatar_url,
  b.avatar_local AS blogger_avatar_local,
  s.id AS shop_id,
  s.name AS shop_name,
  s.price_per_person AS shop_price,
  c.id AS category_id,
  c.name AS category_name,
  ci.id AS city_id,
  ci.name AS city_name,
  ci.province,
  s.address,
  s.latitude,
  s.longitude,
  v.created_at,
  v.updated_at
FROM videos v
INNER JOIN bloggers b ON v.blogger_id = b.id
LEFT JOIN shops s ON v.shop_id = s.id
LEFT JOIN categories c ON s.category_id = c.id
LEFT JOIN cities ci ON s.city_id = ci.id;

-- ============================================
-- 6. 创建存储过程
-- ============================================

-- 6.1 更新视频统计数据
DELIMITER //
CREATE PROCEDURE `update_video_stats`(
  IN p_bvid VARCHAR(20),
  IN p_play_count INT,
  IN p_comment_count INT,
  IN p_like_count INT
)
BEGIN
  UPDATE videos
  SET
    play_count = p_play_count,
    comment_count = p_comment_count,
    like_count = p_like_count,
    updated_at = CURRENT_TIMESTAMP
  WHERE bvid = p_bvid;
END //
DELIMITER ;

-- 6.2 更新分类视频计数
DELIMITER //
CREATE PROCEDURE `update_category_counts`()
BEGIN
  UPDATE categories c
  SET video_count = (
    SELECT COUNT(*)
    FROM videos v
    INNER JOIN shops s ON v.shop_id = s.id
    WHERE s.category_id = c.id
  );
END //
DELIMITER ;

-- 6.3 更新城市视频计数
DELIMITER //
CREATE PROCEDURE `update_city_counts`()
BEGIN
  UPDATE cities ci
  SET video_count = (
    SELECT COUNT(*)
    FROM videos v
    INNER JOIN shops s ON v.shop_id = s.id
    WHERE s.city_id = ci.id
  );
END //
DELIMITER ;

-- ============================================
-- 7. 初始化完成
-- ============================================

SELECT 'Database initialization completed successfully!' AS message;
