<template>
  <div class="home-container">
    <div class="hero-section">
      <h1>欢迎来到朋友圈</h1>
      <p>分享生活，连接朋友，记录美好瞬间</p>
      <div class="action-buttons">
        <button class="login-btn" @click="goToLogin">立即登录</button>
      </div>
    </div>
    <div class="features-section">
      <h2>朋友圈特色</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📸</div>
          <h3>分享生活</h3>
          <p>发布动态，分享你的生活点滴</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">❤️</div>
          <h3>互动交流</h3>
          <p>点赞评论，与朋友互动交流</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔒</div>
          <h3>内容审核</h3>
          <p>严格审核，营造健康的社交环境</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  methods: {
    goToLogin() {
      this.$router.push('/login');
    }
  }
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.hero-section {
  text-align: center;
  padding: 120px 20px;
}

.hero-section h1 {
  font-size: 48px;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.hero-section p {
  font-size: 20px;
  margin-bottom: 40px;
  opacity: 0.9;
}

.action-buttons {
  margin-top: 40px;
}

.login-btn {
  background: white;
  color: #667eea;
  border: none;
  padding: 15px 40px;
  font-size: 18px;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.login-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.features-section {
  background: white;
  color: #333;
  padding: 80px 20px;
  text-align: center;
}

.features-section h2 {
  font-size: 36px;
  margin-bottom: 60px;
  color: #333;
}

.features-grid {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: #f9f9f9;
  padding: 40px;
  border-radius: 15px;
  flex: 1;
  min-width: 280px;
  max-width: 350px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
  color: #667eea;
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
}

.feature-card p {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 36px;
  }
  
  .hero-section p {
    font-size: 18px;
  }
  
  .features-grid {
    flex-direction: column;
    align-items: center;
  }
  
  .feature-card {
    max-width: 100%;
  }
}
</style>