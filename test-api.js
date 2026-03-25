const http = require('http');

// 测试获取朋友圈动态
function testGetPosts() {
  http.get('http://localhost:3000/api/posts?page=1&limit=10', (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('=== 朋友圈动态 ===');
      const result = JSON.parse(data);
      console.log('成功:', result.success);
      console.log('动态数量:', result.posts.length);
      if (result.posts.length > 0) {
        result.posts.forEach(post => {
          console.log(`ID: ${post.id}, 图片路径: ${post.image_url}`);
        });
      }
    });
  }).on('error', (err) => {
    console.error('获取朋友圈动态失败:', err);
  });
}

// 测试获取用户动态
function testGetUserPosts() {
  http.get('http://localhost:3000/api/posts/user/1', (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('\n=== 用户动态 ===');
      const result = JSON.parse(data);
      console.log('成功:', result.success);
      console.log('动态数量:', result.posts.length);
      if (result.posts.length > 0) {
        result.posts.forEach(post => {
          console.log(`ID: ${post.id}, 图片路径: ${post.image_url}`);
        });
      }
    });
  }).on('error', (err) => {
    console.error('获取用户动态失败:', err);
  });
}

// 测试获取待审核动态
function testGetPendingPosts() {
  http.get('http://localhost:3000/api/posts/pending', (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('\n=== 待审核动态 ===');
      const result = JSON.parse(data);
      console.log('成功:', result.success);
      console.log('动态数量:', result.posts.length);
      if (result.posts.length > 0) {
        result.posts.forEach(post => {
          console.log(`ID: ${post.id}, 图片路径: ${post.image_url}`);
        });
      }
    });
  }).on('error', (err) => {
    console.error('获取待审核动态失败:', err);
  });
}

// 运行测试
testGetPosts();
testGetUserPosts();
testGetPendingPosts();
