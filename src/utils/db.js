import mysql from 'mysql2/promise';

// 创建数据库连接池
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123098',
  database: 'friends_moments',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 初始化数据库
export async function initDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // 创建数据库（如果不存在）
    await connection.execute(
      'CREATE DATABASE IF NOT EXISTS friends_moments CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    );
    
    // 切换到friends_moments数据库
    await connection.execute('USE friends_moments');
    
    // 创建users表（如果不存在）
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    
    connection.release();
    console.log('数据库初始化成功');
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
}

// 注册用户
export async function registerUser(username, email, password, role) {
  try {
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, password, role]
    );
    
    connection.release();
    return { success: true, id: result.insertId };
  } catch (error) {
    console.error('注册失败:', error);
    return { success: false, error: error.message };
  }
}

// 根据用户名查找用户
export async function findUserByUsername(username) {
  try {
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    
    connection.release();
    return rows[0] || null;
  } catch (error) {
    console.error('查找用户失败:', error);
    return null;
  }
}

// 根据邮箱查找用户
export async function findUserByEmail(email) {
  try {
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    
    connection.release();
    return rows[0] || null;
  } catch (error) {
    console.error('查找用户失败:', error);
    return null;
  }
}

export { pool };
