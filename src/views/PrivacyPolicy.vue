<template>
  <div class="privacy-container">
    <div class="privacy-content">
      <h1>朋友圈隐私政策</h1>
      <div class="privacy-section">
        <h2>1. 隐私政策的适用范围</h2>
        <p>本隐私政策适用于朋友圈平台收集、使用、存储和保护用户个人信息的行为。</p>
      </div>
      <div class="privacy-section">
        <h2>2. 收集的信息</h2>
        <p>我们可能收集以下信息：</p>
        <ul>
          <li>用户注册信息（如用户名、邮箱等）</li>
          <li>用户发布的动态内容和图片</li>
          <li>用户的互动行为（如点赞、评论等）</li>
          <li>设备信息（如IP地址、浏览器类型等）</li>
        </ul>
      </div>
      <div class="privacy-section">
        <h2>3. 信息的使用</h2>
        <p>我们收集的信息将用于：</p>
        <ul>
          <li>提供和改进朋友圈服务</li>
          <li>与用户沟通</li>
          <li>确保服务的安全性</li>
          <li>内容审核和管理</li>
        </ul>
      </div>
      <div class="privacy-section">
        <h2>4. 信息的保护</h2>
        <p>我们采取各种安全措施保护用户信息，包括但不限于加密技术、访问控制等。</p>
      </div>
      <div class="privacy-section">
        <h2>5. 信息的共享</h2>
        <p>我们不会向第三方共享用户个人信息，除非：</p>
        <ul>
          <li>获得用户的明确授权</li>
          <li>法律法规要求</li>
          <li>保护朋友圈平台的合法权益</li>
        </ul>
      </div>
      <div class="privacy-section">
        <h2>6. Cookie的使用</h2>
        <p>我们可能使用Cookie来改善用户体验，用户可以通过浏览器设置拒绝Cookie。</p>
      </div>
      <div class="privacy-section">
        <h2>7. 隐私政策的修改</h2>
        <p>我们有权随时修改本隐私政策，修改后的政策将在朋友圈平台公布。</p>
      </div>
      <div class="privacy-section">
        <h2>8. 联系我们</h2>
        <p>如果您对本隐私政策有任何疑问，请联系我们。</p>
      </div>
      <div class="back-link">
        <router-link to="/login">返回登录</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.privacy-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 40px 0;
}

.privacy-content {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
  font-size: 28px;
  color: #333;
  text-align: center;
  margin-bottom: 30px;
}

.privacy-section {
  margin-bottom: 25px;
}

h2 {
  font-size: 20px;
  color: #444;
  margin-bottom: 15px;
}

p {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
}

ul {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
  margin-left: 20px;
}

li {
  margin-bottom: 8px;
}

.back-link {
  margin-top: 40px;
  text-align: center;
}

.back-link a {
  color: #667eea;
  text-decoration: none;
  font-size: 16px;
  transition: color 0.3s ease;
}

.back-link a:hover {
  color: #764ba2;
  text-decoration: underline;
}
</style>