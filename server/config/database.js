/**
 * 数据库配置
 */

const path = require('path');

// 从项目根目录加载 .env 文件
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

module.exports = {
  // MySQL配置
  mysql: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'food_explorer',
    charset: 'utf8mb4',
    connectionLimit: 10, // 连接池大小
    queueLimit: 0,
    waitForConnections: true
  },

  // 连接池配置
  pool: {
    min: 2,
    max: 10,
    idle: 10000
  }
};
