const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(cors());

// 创建Picture目录
const pictureDir = path.join(__dirname, 'Picture');
if (!fs.existsSync(pictureDir)) {
  fs.mkdirSync(pictureDir);
}

// 提供Picture目录的静态文件访问
app.use('/Picture', express.static(pictureDir));

// 配置文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, pictureDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// 创建数据库连接池（不指定数据库，用于创建数据库）
const poolWithoutDB = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123456',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 创建数据库连接池（指定数据库）
let pool;

// 初始化数据库
async function initDatabase() {
  try {
    // 先创建数据库（如果不存在）
    const initConnection = await poolWithoutDB.getConnection();
    await initConnection.query(
      'CREATE DATABASE IF NOT EXISTS friends_moments CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci'
    );
    initConnection.release();
    
    // 创建指定数据库的连接池
    pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '123456',
      database: 'friends_moments',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    
    const connection = await pool.getConnection();
    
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
    
    // 创建动态表（posts）
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        content TEXT NOT NULL,
        image_url VARCHAR(255),
        likes_count INT DEFAULT 0,
        status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    
    // 创建用户动态关联表（user_posts）
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS user_posts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        post_id INT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_post (user_id, post_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    
    // 创建点赞表（likes）
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS likes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        post_id INT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
        UNIQUE KEY unique_user_like (user_id, post_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    
    connection.release();
    console.log('数据库初始化成功');
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
}

// 注册用户
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, password, role]
    );
    
    connection.release();
    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('注册失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 登录验证
app.post('/api/login', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    
    connection.release();
    
    if (rows.length === 0) {
      res.json({ success: false, message: '用户名或密码错误' });
      return;
    }
    
    const user = rows[0];
    if (user.password !== password) {
      res.json({ success: false, message: '用户名或密码错误' });
      return;
    }
    
    if (user.role !== role) {
      res.json({ success: false, message: '角色选择错误' });
      return;
    }
    
    res.json({ success: true, user });
  } catch (error) {
    console.error('登录失败:', error);
    res.json({ success: false, message: '登录失败，请稍后重试' });
  }
});

// ========== 朋友圈功能API ==========

// 发布动态
app.post('/api/posts', upload.single('image'), async (req, res) => {
  try {
    const { user_id, content } = req.body;
    const image_url = req.file ? `/Picture/${req.file.filename}` : null;
    
    const connection = await pool.getConnection();
    
    // 插入动态
    const [result] = await connection.execute(
      'INSERT INTO posts (user_id, content, image_url, status) VALUES (?, ?, ?, ?)',
      [user_id, content, image_url, 'pending']
    );
    
    const postId = result.insertId;
    
    // 插入用户动态关联表
    await connection.execute(
      'INSERT INTO user_posts (user_id, post_id) VALUES (?, ?)',
      [user_id, postId]
    );
    
    connection.release();
    res.json({ success: true, id: postId, message: '动态发布成功，等待审核' });
  } catch (error) {
    console.error('发布动态失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 获取已通过审核的动态列表（首页展示）
app.get('/api/posts', async (req, res) => {
  try {
    const { page = 1, limit = 10, user_id } = req.query;
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const offset = (pageNum - 1) * limitNum;
    
    console.log(`获取动态列表请求: page=${pageNum}, limit=${limitNum}, user_id=${user_id}`);
    
    const connection = await pool.getConnection();
    
    // 获取动态列表
    const [posts] = await connection.query(`
      SELECT p.*, u.username 
      FROM posts p 
      JOIN users u ON p.user_id = u.id 
      WHERE p.status = 'approved' 
      ORDER BY p.created_at DESC 
      LIMIT ${limitNum} OFFSET ${offset}
    `);
    
    console.log(`查询到 ${posts.length} 条已审核动态`);
    
    // 获取总数
    const [countResult] = await connection.query(
      'SELECT COUNT(*) as total FROM posts WHERE status = "approved"'
    );
    
    console.log(`已审核动态总数: ${countResult[0].total}`);
    
    // 检查当前用户是否点赞
    if (user_id) {
      for (let post of posts) {
        const [likes] = await connection.execute(
          'SELECT id FROM likes WHERE user_id = ? AND post_id = ?',
          [user_id, post.id]
        );
        post.is_liked = likes.length > 0;
      }
    }
    
    connection.release();
    res.json({ 
      success: true, 
      posts, 
      total: countResult[0].total,
      page: pageNum,
      totalPages: Math.ceil(countResult[0].total / limitNum)
    });
  } catch (error) {
    console.error('获取动态列表失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 获取用户自己的动态（包括待审核和未通过的）
app.get('/api/posts/user/:user_id', async (req, res) => {
  try {
    const { user_id } = req.params;
    const connection = await pool.getConnection();
    
    const [posts] = await connection.execute(`
      SELECT p.*, u.username 
      FROM posts p 
      JOIN users u ON p.user_id = u.id 
      WHERE p.user_id = ? 
      ORDER BY p.created_at DESC
    `, [user_id]);
    
    connection.release();
    res.json({ success: true, posts });
  } catch (error) {
    console.error('获取用户动态失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 获取待审核的动态列表（管理员用）
app.get('/api/posts/pending', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    
    const [posts] = await connection.execute(`
      SELECT p.*, u.username 
      FROM posts p 
      JOIN users u ON p.user_id = u.id 
      WHERE p.status = 'pending' 
      ORDER BY p.created_at DESC
    `);
    
    connection.release();
    res.json({ success: true, posts });
  } catch (error) {
    console.error('获取待审核动态失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 审核动态
app.put('/api/posts/:post_id/review', async (req, res) => {
  try {
    const { post_id } = req.params;
    const { status } = req.body;
    
    const connection = await pool.getConnection();
    
    await connection.execute(
      'UPDATE posts SET status = ? WHERE id = ?',
      [status, post_id]
    );
    
    connection.release();
    res.json({ success: true, message: status === 'approved' ? '审核通过' : '审核未通过' });
  } catch (error) {
    console.error('审核动态失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 删除动态
app.delete('/api/posts/:post_id', async (req, res) => {
  try {
    const { post_id } = req.params;
    const { user_id, role } = req.query;
    
    const connection = await pool.getConnection();
    
    // 检查权限
    const [posts] = await connection.execute(
      'SELECT * FROM posts WHERE id = ?',
      [post_id]
    );
    
    if (posts.length === 0) {
      connection.release();
      res.json({ success: false, message: '动态不存在' });
      return;
    }
    
    const post = posts[0];
    
    // 只有发布者本人或管理员可以删除
    if (post.user_id != user_id && role !== 'admin') {
      connection.release();
      res.json({ success: false, message: '无权删除此动态' });
      return;
    }
    
    // 删除图片文件
    if (post.image_url) {
      const imagePath = path.join(__dirname, post.image_url);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    
    // 删除动态（关联表会自动级联删除）
    await connection.execute('DELETE FROM posts WHERE id = ?', [post_id]);
    
    connection.release();
    res.json({ success: true, message: '删除成功' });
  } catch (error) {
    console.error('删除动态失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 点赞/取消点赞
app.post('/api/posts/:post_id/like', async (req, res) => {
  try {
    const { post_id } = req.params;
    const { user_id } = req.body;
    
    const connection = await pool.getConnection();
    
    // 检查是否已经点赞
    const [existingLikes] = await connection.execute(
      'SELECT id FROM likes WHERE user_id = ? AND post_id = ?',
      [user_id, post_id]
    );
    
    if (existingLikes.length > 0) {
      // 取消点赞
      await connection.execute(
        'DELETE FROM likes WHERE user_id = ? AND post_id = ?',
        [user_id, post_id]
      );
      await connection.execute(
        'UPDATE posts SET likes_count = likes_count - 1 WHERE id = ?',
        [post_id]
      );
      connection.release();
      res.json({ success: true, liked: false, message: '取消点赞成功' });
    } else {
      // 点赞
      await connection.execute(
        'INSERT INTO likes (user_id, post_id) VALUES (?, ?)',
        [user_id, post_id]
      );
      await connection.execute(
        'UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?',
        [post_id]
      );
      connection.release();
      res.json({ success: true, liked: true, message: '点赞成功' });
    }
  } catch (error) {
    console.error('点赞操作失败:', error);
    res.json({ success: false, error: error.message });
  }
});

// 初始化数据库
initDatabase();

// 启动服务器
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
  console.log('使用MySQL数据库进行验证');
});
