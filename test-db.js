const mysql = require('mysql2/promise');

async function checkDatabase() {
  const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '123456',
    database: 'friends_moments',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  try {
    const connection = await pool.getConnection();
    
    // 检查所有动态
    console.log('=== 所有动态 ===');
    const [allPosts] = await connection.execute('SELECT * FROM posts ORDER BY created_at DESC');
    console.log('总数:', allPosts.length);
    allPosts.forEach(post => {
      console.log(`ID: ${post.id}, 用户: ${post.user_id}, 状态: ${post.status}, 图片: ${post.image_url}`);
    });
    
    // 检查已审核的动态
    console.log('\n=== 已审核的动态 ===');
    const [approvedPosts] = await connection.execute('SELECT * FROM posts WHERE status = ?', ['approved']);
    console.log('总数:', approvedPosts.length);
    approvedPosts.forEach(post => {
      console.log(`ID: ${post.id}, 用户: ${post.user_id}, 图片: ${post.image_url}`);
    });
    
    // 检查待审核的动态
    console.log('\n=== 待审核的动态 ===');
    const [pendingPosts] = await connection.execute('SELECT * FROM posts WHERE status = ?', ['pending']);
    console.log('总数:', pendingPosts.length);
    pendingPosts.forEach(post => {
      console.log(`ID: ${post.id}, 用户: ${post.user_id}, 图片: ${post.image_url}`);
    });
    
    connection.release();
  } catch (error) {
    console.error('数据库查询失败:', error);
  } finally {
    await pool.end();
  }
}

checkDatabase();
