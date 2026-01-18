/**
 * 数据库连接模块
 */

const mysql = require('mysql2/promise');
const dbConfig = require('../config/database');

// 创建连接池
const pool = mysql.createPool(dbConfig.mysql);

/**
 * 执行查询
 */
async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

/**
 * 执行单条查询
 */
async function queryOne(sql, params = []) {
  const rows = await query(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

/**
 * 测试连接
 */
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✓ MySQL数据库连接成功');
    connection.release();
    return true;
  } catch (error) {
    console.error('✗ MySQL数据库连接失败:', error.message);
    return false;
  }
}

/**
 * 关闭连接池
 */
async function close() {
  await pool.end();
  console.log('数据库连接池已关闭');
}

module.exports = {
  pool,
  query,
  queryOne,
  testConnection,
  close
};
