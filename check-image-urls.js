const mysql = require('mysql2/promise');

async function checkImageUrls() {
  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '123098',
    database: 'friends_moments',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  try {
    const connection = await pool.getConnection();
    
    // 检查所有动态的图片路径
    const [posts] = await connection.execute('SELECT id, image_url FROM posts WHERE image_url IS NOT NULL');
    
    console.log('=== 动态图片路径 ===');
    posts.forEach(post => {
      console.log(`ID: ${post.id}, 图片路径: ${post.image_url}`);
    });
    
    connection.release();
  } catch (error) {
    console.error('查询失败:', error);
  } finally {
    await pool.end();
  }
}

checkImageUrls();
