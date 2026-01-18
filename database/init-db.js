/**
 * 数据库初始化脚本 - 使用Node.js执行SQL
 */

const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// 从项目根目录加载 .env 文件
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function initDatabase() {
  console.log('开始初始化数据库...\n');

  let connection;

  try {
    // 先连接到MySQL服务器（不指定数据库）
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      charset: 'utf8mb4',
      multipleStatements: true  // 允许执行多条SQL语句
    });

    console.log('✓ MySQL服务器连接成功\n');

    // 读取SQL文件
    const sqlFile = path.join(__dirname, 'init.sql');
    let sql = fs.readFileSync(sqlFile, 'utf8');

    console.log('执行SQL脚本...');

    // 移除 DELIMITER 和存储过程相关的SQL（mysql2不支持）
    // 只保留表结构、视图和初始数据
    const delimiterIndex = sql.indexOf('DELIMITER //');
    if (delimiterIndex !== -1) {
      sql = sql.substring(0, delimiterIndex);
      console.log('  (已跳过存储过程部分)');
    }

    // 执行SQL脚本
    await connection.query(sql);

    console.log('✓ 数据库初始化完成\n');

    // 验证数据库
    await connection.query(`USE ${process.env.DB_NAME || 'food_explorer'}`);

    const [tables] = await connection.query('SHOW TABLES');
    console.log('创建的表:');
    tables.forEach(t => {
      console.log('  -', Object.values(t)[0]);
    });

    console.log('\n✓ 数据库初始化成功！');

  } catch (error) {
    console.error('✗ 初始化失败:', error.message);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// 执行初始化
initDatabase().catch(error => {
  console.error('程序异常:', error);
  process.exit(1);
});
