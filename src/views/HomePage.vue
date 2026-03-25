<template>
  <div class="homepage-container">
    <!-- 海底气泡背景 -->
    <div class="ocean-background">
      <!-- 气泡容器 -->
      <div class="bubbles-container">
        <div v-for="i in 20" :key="i" class="bubble" :style="{ animationDelay: i * 0.5 + 's' }"></div>
      </div>
      <!-- 海底纹理 -->
      <div class="ocean-floor"></div>
    </div>
    
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="header-content">
        <h1 class="logo">朋友圈</h1>
        <div class="user-info">
          <span class="username">{{ currentUser?.username }}</span>
          <span class="role-badge" :class="currentUser?.role">
            {{ currentUser?.role === 'admin' ? '管理员' : '用户' }}
          </span>
          <button class="logout-btn" @click="logout">退出登录</button>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 左侧边栏 -->
      <aside class="sidebar">
        <nav class="nav-menu">
          <button 
            class="nav-item" 
            :class="{ active: currentTab === 'create' }"
            @click="currentTab = 'create'"
          >
            <span class="nav-icon">✏️</span>
            <span>发布动态</span>
          </button>
          <button 
            class="nav-item" 
            :class="{ active: currentTab === 'feed' }"
            @click="currentTab = 'feed'"
          >
            <span class="nav-icon">🏠</span>
            <span>朋友圈</span>
          </button>
          <button 
            class="nav-item" 
            :class="{ active: currentTab === 'my-posts' }"
            @click="currentTab = 'my-posts'"
          >
            <span class="nav-icon">📝</span>
            <span>我的发布</span>
          </button>
          <button 
            v-if="currentUser?.role === 'admin'"
            class="nav-item" 
            :class="{ active: currentTab === 'review' }"
            @click="currentTab = 'review'"
          >
            <span class="nav-icon">✅</span>
            <span>内容审核</span>
          </button>
        </nav>
      </aside>

      <!-- 内容区域 -->
      <main class="content">
        <!-- 发表动态 -->
        <div v-if="currentTab === 'create'" class="create-post">
          <h2 class="section-title">发布动态</h2>
          <div class="post-input-area">
            <textarea 
              v-model="newPostContent" 
              placeholder="分享你的生活，记录美好瞬间..."
              class="post-textarea"
            ></textarea>
            
            <!-- 图片预览区域 -->
            <div v-if="imagePreview" class="image-preview-container">
              <img :src="imagePreview" class="image-preview" alt="预览图片">
              <button class="remove-image-btn" @click="removeImage" title="删除图片">
                ✕
              </button>
            </div>
            
            <div class="post-actions">
              <div class="image-upload">
                <input 
                  type="file" 
                  ref="imageInput"
                  @change="handleImageSelect"
                  accept="image/*"
                  class="image-input"
                >
                <button class="upload-btn" @click="$refs.imageInput.click()">
                  <span>📷</span>
                  <span>{{ selectedImage ? '更换图片' : '添加图片' }}</span>
                </button>
                <span v-if="selectedImage" class="image-name">{{ selectedImage.name }}</span>
              </div>
              <button class="submit-btn" @click="createPost" :disabled="!newPostContent.trim()">
                发布
              </button>
            </div>
          </div>
        </div>

        <!-- 动态列表 -->
        <div class="posts-list">
          <!-- 朋友圈 - 展示所有已通过审核的动态 -->
          <template v-if="currentTab === 'feed'">
            <h2 class="section-title">朋友圈</h2>
            <div v-if="posts.length === 0" class="empty-state">
              <p>还没有动态，快来发布你的第一条吧！</p>
            </div>
            <div 
              v-for="post in posts" 
              :key="post.id" 
              class="post-card"
            >
              <div class="post-header">
                <div class="post-author">
                  <span class="author-name">{{ post.username }}</span>
                  <span class="post-time">{{ formatTime(post.created_at) }}</span>
                </div>
              </div>
              <div class="post-content">
                <p class="post-text">{{ post.content }}</p>
                <img v-if="post.image_url" :src="post.image_url" class="post-image" alt="动态图片">
              </div>
              <div class="post-footer">
                <button 
                  class="like-btn" 
                  :class="{ liked: post.is_liked }"
                  @click="toggleLike(post)"
                >
                  <span>{{ post.is_liked ? '❤️' : '🤍' }}</span>
                  <span>{{ post.likes_count }}</span>
                </button>
              </div>
            </div>
            <!-- 分页 -->
            <div v-if="totalPages > 1" class="pagination">
              <button 
                :disabled="currentPage === 1" 
                @click="changePage(currentPage - 1)"
                class="page-btn"
              >
                上一页
              </button>
              <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
              <button 
                :disabled="currentPage === totalPages" 
                @click="changePage(currentPage + 1)"
                class="page-btn"
              >
                下一页
              </button>
            </div>
          </template>

          <!-- 我的动态 -->
          <template v-if="currentTab === 'my-posts'">
            <h2 class="section-title">我的发布</h2>
            <div v-if="myPosts.length === 0" class="empty-state">
              <p>你还没有发布过动态，去分享你的生活吧！</p>
            </div>
            <div 
              v-for="post in myPosts" 
              :key="post.id" 
              class="post-card"
              :class="post.status"
            >
              <div class="post-header">
                <div class="post-author">
                  <span class="author-name">{{ post.username }}</span>
                  <span class="post-time">{{ formatTime(post.created_at) }}</span>
                </div>
                <span class="status-badge" :class="post.status">
                  {{ getStatusText(post.status) }}
                </span>
              </div>
              <div class="post-content">
                <p class="post-text">{{ post.content }}</p>
                <img v-if="post.image_url" :src="post.image_url" class="post-image" alt="动态图片">
              </div>
              <div class="post-footer">
                <span class="likes-count">❤️ {{ post.likes_count }}</span>
                <button class="delete-btn" @click="deletePost(post.id)">删除</button>
              </div>
            </div>
          </template>

          <!-- 审核动态（管理员） -->
          <template v-if="currentTab === 'review'">
            <h2 class="section-title">内容审核</h2>
            <div v-if="pendingPosts.length === 0" class="empty-state">
              <p>暂无待审核的内容</p>
            </div>
            <div 
              v-for="post in pendingPosts" 
              :key="post.id" 
              class="post-card pending"
            >
              <div class="post-header">
                <div class="post-author">
                  <span class="author-name">{{ post.username }}</span>
                  <span class="post-time">{{ formatTime(post.created_at) }}</span>
                </div>
              </div>
              <div class="post-content">
                <p class="post-text">{{ post.content }}</p>
                <img v-if="post.image_url" :src="post.image_url" class="post-image" alt="动态图片">
              </div>
              <div class="post-footer">
                <div class="review-actions">
                  <button class="approve-btn" @click="reviewPost(post.id, 'approved')">通过</button>
                  <button class="reject-btn" @click="reviewPost(post.id, 'rejected')">拒绝</button>
                </div>
                <button class="delete-btn" @click="deletePost(post.id)">删除</button>
              </div>
            </div>
          </template>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import { 
  createPost, 
  getPosts, 
  getUserPosts, 
  getPendingPosts, 
  reviewPost, 
  deletePost, 
  toggleLike 
} from '../utils/api.js';

export default {
  name: 'HomePage',
  data() {
    return {
      currentUser: null,
      currentTab: 'create',
      newPostContent: '',
      selectedImage: null,
      imagePreview: null,
      posts: [],
      myPosts: [],
      pendingPosts: [],
      currentPage: 1,
      totalPages: 1,
      pageSize: 10
    }
  },
  mounted() {
    // 从localStorage获取当前用户信息
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      this.currentUser = JSON.parse(userStr);
      this.loadPosts();
    } else {
      // 未登录，跳转到登录页
      this.$router.push('/login');
    }
  },
  methods: {
    // 加载动态列表
    async loadPosts() {
      try {
        if (this.currentTab === 'feed') {
          const result = await getPosts(this.currentPage, this.pageSize, this.currentUser?.id);
          console.log('获取朋友圈动态结果:', result);
          if (result.success) {
            this.posts = result.posts;
            this.totalPages = result.totalPages;
          } else {
            console.error('获取朋友圈动态失败:', result.error);
          }
        } else if (this.currentTab === 'my-posts') {
          const result = await getUserPosts(this.currentUser.id);
          console.log('获取我的动态结果:', result);
          if (result.success) {
            this.myPosts = result.posts;
          } else {
            console.error('获取我的动态失败:', result.error);
          }
        } else if (this.currentTab === 'review') {
          const result = await getPendingPosts();
          console.log('获取待审核动态结果:', result);
          if (result.success) {
            this.pendingPosts = result.posts;
          } else {
            console.error('获取待审核动态失败:', result.error);
          }
        }
      } catch (error) {
        console.error('加载动态列表出错:', error);
      }
    },

    // 处理图片选择
    handleImageSelect(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedImage = file;
        // 创建图片预览
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreview = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },

    // 删除已选择的图片
    removeImage() {
      this.selectedImage = null;
      this.imagePreview = null;
      if (this.$refs.imageInput) {
        this.$refs.imageInput.value = '';
      }
    },

    // 发布动态
    async createPost() {
      if (!this.newPostContent.trim()) return;
      
      const result = await createPost(
        this.currentUser.id,
        this.newPostContent,
        this.selectedImage
      );
      
      if (result.success) {
        alert('动态发布成功，等待审核');
        this.newPostContent = '';
        this.selectedImage = null;
        this.imagePreview = null;
        if (this.$refs.imageInput) {
          this.$refs.imageInput.value = '';
        }
      } else {
        alert('发布失败: ' + result.error);
      }
    },

    // 点赞/取消点赞
    async toggleLike(post) {
      const result = await toggleLike(post.id, this.currentUser.id);
      if (result.success) {
        post.is_liked = result.liked;
        post.likes_count += result.liked ? 1 : -1;
      }
    },

    // 审核动态
    async reviewPost(postId, status) {
      const result = await reviewPost(postId, status);
      if (result.success) {
        alert(result.message);
        this.loadPosts();
      } else {
        alert('审核失败: ' + result.error);
      }
    },

    // 删除动态
    async deletePost(postId) {
      if (!confirm('确定要删除这条动态吗？')) return;
      
      const result = await deletePost(postId, this.currentUser.id, this.currentUser.role);
      if (result.success) {
        alert('删除成功');
        this.loadPosts();
      } else {
        alert('删除失败: ' + result.message);
      }
    },

    // 切换页面
    changePage(page) {
      this.currentPage = page;
      this.loadPosts();
    },

    // 退出登录
    logout() {
      localStorage.removeItem('currentUser');
      this.$router.push('/login');
    },

    // 格式化时间
    formatTime(timeStr) {
      const date = new Date(timeStr);
      return date.toLocaleString('zh-CN');
    },

    // 获取状态文本
    getStatusText(status) {
      const statusMap = {
        'pending': '待审核',
        'approved': '已通过',
        'rejected': '未通过'
      };
      return statusMap[status] || status;
    }
  },
  watch: {
    currentTab() {
      this.currentPage = 1;
      this.loadPosts();
    }
  }
}
</script>

<style scoped>
.homepage-container {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

/* 海底背景 */
.ocean-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #87CEEB 0%, #FFFFFF 100%);
  z-index: 0;
  overflow: hidden;
}

/* 气泡容器 */
.bubbles-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
}

/* 气泡 */
.bubble {
  position: absolute;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 50%;
  animation: rise 8s ease-in-out infinite;
  opacity: 0.8;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.7);
  z-index: 1;
}

/* 气泡内部细节 */
.bubble::before {
  content: '';
  position: absolute;
  width: 30%;
  height: 30%;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  top: 15%;
  left: 15%;
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
}

/* 更大、更随机位置的气泡 */
.bubble:nth-child(1) {
  width: 40px;
  height: 40px;
  left: 8%;
  bottom: -40px;
  animation-delay: 0s;
  animation-duration: 7s;
}

.bubble:nth-child(2) {
  width: 30px;
  height: 30px;
  left: 22%;
  bottom: -30px;
  animation-delay: 0.5s;
  animation-duration: 6s;
}

.bubble:nth-child(3) {
  width: 45px;
  height: 45px;
  left: 35%;
  bottom: -45px;
  animation-delay: 1s;
  animation-duration: 8s;
}

.bubble:nth-child(4) {
  width: 35px;
  height: 35px;
  left: 48%;
  bottom: -35px;
  animation-delay: 1.5s;
  animation-duration: 7.5s;
}

.bubble:nth-child(5) {
  width: 42px;
  height: 42px;
  left: 60%;
  bottom: -42px;
  animation-delay: 2s;
  animation-duration: 6.5s;
}

.bubble:nth-child(6) {
  width: 32px;
  height: 32px;
  left: 75%;
  bottom: -32px;
  animation-delay: 2.5s;
  animation-duration: 7s;
}

.bubble:nth-child(7) {
  width: 48px;
  height: 48px;
  left: 90%;
  bottom: -48px;
  animation-delay: 3s;
  animation-duration: 8.5s;
}

.bubble:nth-child(8) {
  width: 38px;
  height: 38px;
  left: 15%;
  bottom: -38px;
  animation-delay: 3.5s;
  animation-duration: 6s;
}

.bubble:nth-child(9) {
  width: 43px;
  height: 43px;
  left: 28%;
  bottom: -43px;
  animation-delay: 4s;
  animation-duration: 7.5s;
}

.bubble:nth-child(10) {
  width: 36px;
  height: 36px;
  left: 42%;
  bottom: -36px;
  animation-delay: 4.5s;
  animation-duration: 6.5s;
}

.bubble:nth-child(11) {
  width: 46px;
  height: 46px;
  left: 55%;
  bottom: -46px;
  animation-delay: 5s;
  animation-duration: 8s;
}

.bubble:nth-child(12) {
  width: 34px;
  height: 34px;
  left: 68%;
  bottom: -34px;
  animation-delay: 5.5s;
  animation-duration: 7s;
}

.bubble:nth-child(13) {
  width: 41px;
  height: 41px;
  left: 82%;
  bottom: -41px;
  animation-delay: 6s;
  animation-duration: 6s;
}

.bubble:nth-child(14) {
  width: 39px;
  height: 39px;
  left: 5%;
  bottom: -39px;
  animation-delay: 6.5s;
  animation-duration: 7.5s;
}

.bubble:nth-child(15) {
  width: 47px;
  height: 47px;
  left: 18%;
  bottom: -47px;
  animation-delay: 7s;
  animation-duration: 8.5s;
}

.bubble:nth-child(16) {
  width: 37px;
  height: 37px;
  left: 32%;
  bottom: -37px;
  animation-delay: 7.5s;
  animation-duration: 6.5s;
}

.bubble:nth-child(17) {
  width: 44px;
  height: 44px;
  left: 45%;
  bottom: -44px;
  animation-delay: 8s;
  animation-duration: 7s;
}

.bubble:nth-child(18) {
  width: 33px;
  height: 33px;
  left: 58%;
  bottom: -33px;
  animation-delay: 8.5s;
  animation-duration: 6s;
}

.bubble:nth-child(19) {
  width: 49px;
  height: 49px;
  left: 72%;
  bottom: -49px;
  animation-delay: 9s;
  animation-duration: 8s;
}

.bubble:nth-child(20) {
  width: 31px;
  height: 31px;
  left: 88%;
  bottom: -31px;
  animation-delay: 9.5s;
  animation-duration: 7.5s;
}

/* 气泡上升动画 */
@keyframes rise {
  0% {
    transform: translateY(0) scale(0) translateX(0);
    opacity: 0;
  }
  10% {
    transform: translateY(-50px) scale(1) translateX(10px);
    opacity: 0.9;
  }
  50% {
    transform: translateY(-40vh) scale(1) translateX(-15px);
    opacity: 0.9;
  }
  90% {
    transform: translateY(-80vh) scale(1) translateX(5px);
    opacity: 0.7;
  }
  100% {
    transform: translateY(-100vh) scale(0) translateX(0);
    opacity: 0;
  }
}

/* 光线效果 */
.ocean-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to bottom, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%);
  pointer-events: none;
  z-index: 3;
}

.header {
  background: rgba(136, 220, 220, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #1976d2;
  margin: 0;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.username {
  font-weight: 500;
  color: #333;
}

.role-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.role-badge.admin {
  background: #e3f2fd;
  color: #1976d2;
}

.role-badge.user {
  background: #f3e5f5;
  color: #7b1fa2;
}

.logout-btn {
  padding: 8px 16px;
  background: #ff5252;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.logout-btn:hover {
  background: #f44336;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  gap: 20px;
  position: relative;
  z-index: 10;
}

.sidebar {
  width: 200px;
  flex-shrink: 0;
}

.nav-menu {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.nav-item {
  width: 100%;
  padding: 15px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  transition: all 0.3s;
}

.nav-item:hover {
  background: #f5f5f5;
}

.nav-item.active {
  background: #e3f2fd;
  color: #1976d2;
}

.nav-icon {
  font-size: 20px;
}

.content {
  flex: 1;
}

.create-post {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.post-textarea {
  width: 100%;
  min-height: 100px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  resize: vertical;
  font-size: 14px;
  font-family: inherit;
  box-sizing: border-box;
}

.post-textarea:focus {
  outline: none;
  border-color: #1976d2;
}

/* 图片预览样式 */
.image-preview-container {
  position: relative;
  display: inline-block;
  margin: 15px 0;
  max-width: 300px;
}

.image-preview {
  max-width: 100%;
  max-height: 200px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  object-fit: cover;
}

.remove-image-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ff5252;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  transition: all 0.3s;
}

.remove-image-btn:hover {
  background: #f44336;
  transform: scale(1.1);
}

.post-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.image-upload {
  display: flex;
  align-items: center;
  gap: 10px;
}

.image-input {
  display: none;
}

.upload-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.upload-btn:hover {
  background: #eeeeee;
}

.image-name {
  font-size: 12px;
  color: #666;
}

.submit-btn {
  padding: 10px 24px;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}

.submit-btn:hover:not(:disabled) {
  background: #1565c0;
}

.submit-btn:disabled {
  background: #bbdefb;
  cursor: not-allowed;
}

.section-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #333;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.post-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.post-card.pending {
  border-left: 4px solid #ff9800;
}

.post-card.approved {
  border-left: 4px solid #4caf50;
}

.post-card.rejected {
  border-left: 4px solid #f44336;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.post-author {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.author-name {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.post-time {
  font-size: 12px;
  color: #999;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.pending {
  background: #fff3e0;
  color: #f57c00;
}

.status-badge.approved {
  background: #e8f5e9;
  color: #388e3c;
}

.status-badge.rejected {
  background: #ffebee;
  color: #d32f2f;
}

.post-content {
  margin-bottom: 15px;
}

.post-text {
  margin: 0 0 15px 0;
  line-height: 1.6;
  color: #333;
  font-size: 15px;
}

.post-image {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  object-fit: cover;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 15px;
  border-top: 1px solid #f0f0f0;
}

.like-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  background: none;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
}

.like-btn:hover {
  background: #f5f5f5;
}

.like-btn.liked {
  background: #ffebee;
  border-color: #ef5350;
  color: #d32f2f;
}

.likes-count {
  color: #666;
  font-size: 14px;
}

.delete-btn {
  padding: 6px 12px;
  background: #ff5252;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.delete-btn:hover {
  background: #f44336;
}

.review-actions {
  display: flex;
  gap: 10px;
}

.approve-btn {
  padding: 8px 16px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.approve-btn:hover {
  background: #43a047;
}

.reject-btn {
  padding: 8px 16px;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.reject-btn:hover {
  background: #e53935;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
  padding: 20px;
}

.page-btn {
  padding: 8px 16px;
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.page-btn:hover:not(:disabled) {
  background: #f5f5f5;
}

.page-btn:disabled {
  background: #f5f5f5;
  color: #999;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: #666;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state p {
  font-size: 16px;
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
  }
  
  .nav-menu {
    display: flex;
    overflow-x: auto;
  }
  
  .nav-item {
    white-space: nowrap;
  }
}
</style>
