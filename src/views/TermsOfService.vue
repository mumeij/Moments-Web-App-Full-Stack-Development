<template>
  <div class="terms-container">
    <div class="terms-content">
      <h1>朋友圈服务条款</h1>
      <div class="terms-section">
        <h2>1. 接受条款</h2>
        <p>通过使用朋友圈平台，您同意遵守本服务条款。如果您不接受这些条款，请不要使用朋友圈平台。</p>
      </div>
      <div class="terms-section">
        <h2>2. 服务内容</h2>
        <p>朋友圈平台提供的服务包括但不限于：用户注册、登录、发布动态、浏览动态、点赞互动等功能。我们保留随时修改或终止服务的权利。</p>
      </div>
      <div class="terms-section">
        <h2>3. 用户义务</h2>
        <p>用户在使用朋友圈服务时，应遵守法律法规，不得利用本服务从事任何违法违规活动，不得发布不良信息。</p>
      </div>
      <div class="terms-section">
        <h2>4. 知识产权</h2>
        <p>朋友圈平台的所有内容（包括但不限于文字、图片、音频、视频等）的知识产权归朋友圈平台所有。</p>
      </div>
      <div class="terms-section">
        <h2>5. 内容审核</h2>
        <p>用户发布的所有内容均需经过平台审核，审核通过后方可在朋友圈展示。</p>
      </div>
      <div class="terms-section">
        <h2>6. 免责声明</h2>
        <p>朋友圈平台不对因使用本服务而产生的任何直接或间接损失承担责任。</p>
      </div>
      <div class="terms-section">
        <h2>7. 条款修改</h2>
        <p>我们有权随时修改本服务条款，修改后的条款将在朋友圈平台公布。</p>
      </div>
      <div class="terms-section">
        <h2>8. 适用法律</h2>
        <p>本服务条款的解释和执行均适用中华人民共和国法律。</p>
      </div>
      <div class="back-link">
        <router-link to="/login">返回登录</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.terms-container {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 40px 0;
}

.terms-content {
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

.terms-section {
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