<template>
  <div class="login-container" @mousedown="handleMouseDown" @mouseup="handleMouseUp" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave">
    <!-- 艺术背景装饰 -->
    <div class="art-background">
      <!-- 动态圆形 -->
      <div class="art-circle circle-1"></div>
      <div class="art-circle circle-2"></div>
      <div class="art-circle circle-3"></div>
      <div class="art-circle circle-4"></div>
      <div class="art-circle circle-5"></div>
      
      <!-- 网格背景 -->
      <div class="art-grid"></div>
      
      <!-- 粒子效果 -->
      <div class="particles-container" ref="particlesContainer"></div>
      
      <!-- 光线效果 -->
      <div class="light-rays"></div>
      
      <!-- 环绕装饰 -->
      <div class="orbit-ring ring-1"></div>
      <div class="orbit-ring ring-2"></div>
      <div class="orbit-ring ring-3"></div>
      
      <!-- 太阳系天体 -->
      <div class="solar-system">
        <div class="celestial-body sun"></div>
        <div class="celestial-body earth"></div>
        <div class="celestial-body moon"></div>
        <div class="celestial-body jupiter"></div>
        <div class="celestial-body saturn">
          <div class="saturn-rings"></div>
        </div>
      </div>
      
      <!-- 流星雨效果 -->
      <div class="meteor-shower" ref="meteorShower"></div>
    </div>
    
    <div class="login-form-wrapper">
      <div class="login-header">
        <div class="logo-container">
          <div class="logo-shape">
            <span class="logo-text">A</span>
          </div>
        </div>
        <h1 class="login-title">欢迎回来</h1>
        <p class="login-subtitle">艺术源于生活，登录开启创意之旅</p>
      </div>
      
      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <div class="input-wrapper">
            <span class="input-icon">👤</span>
            <input 
              type="text" 
              v-model="form.username" 
              class="form-input" 
              placeholder="用户名"
              required
              @blur="handleUsernameBlur"
            >
          </div>
          <p v-if="usernameTouched && !form.username" class="validation-error">
            <span class="error-icon">✗</span>
            用户名不能为空
          </p>
        </div>
        
        <div class="form-group">
          <div class="input-wrapper">
            <span class="input-icon">🔒</span>
            <input 
              type="password" 
              v-model="form.password" 
              class="form-input" 
              placeholder="密码"
              required
              @blur="handlePasswordBlur"
            >
          </div>
          <p v-if="passwordTouched && !form.password" class="validation-error">
            <span class="error-icon">✗</span>
            密码不能为空
          </p>
        </div>
        
        <div class="form-group">
          <label class="form-label">选择角色</label>
          <div class="role-selector">
            <label class="role-option" :class="{ active: form.role === 'admin' }">
              <input type="radio" v-model="form.role" value="admin">
              <span class="role-icon">👑</span>
              <span class="role-text">管理员</span>
            </label>
            <label class="role-option" :class="{ active: form.role === 'user' }">
              <input type="radio" v-model="form.role" value="user">
              <span class="role-icon">👤</span>
              <span class="role-text">用户</span>
            </label>

          </div>
        </div>
        
        <div class="form-options">
          <label class="remember-me">
            <input type="checkbox" v-model="form.remember">
            <span class="checkmark"></span>
            <span class="label-text">记住我</span>
          </label>
          <a href="#" class="forgot-password" @click.prevent="showForgotPassword">忘记密码？</a>
        </div>
        
        <!-- 记住我提示 -->
        <p v-if="showRememberMeError" class="validation-error remember-me-error">
          <span class="error-icon">✗</span>
          请先勾选"记住我"
        </p>
        
        <!-- 人机验证 -->
        <div class="form-group">
          <label class="form-label">人机验证</label>
          <div class="captcha-container">
            <div class="captcha-slider" ref="captchaSlider">
              <div class="captcha-track">
                <div class="captcha-target" :style="{ left: captcha.targetPosition + 'px' }"></div>
                <div class="captcha-progress" :style="{ width: captcha.position + 'px' }"></div>
              </div>
              <div 
                class="captcha-handle" 
                :class="{ 'dragging': captcha.isDragging, 'valid': captcha.isValid }"
                :style="{ left: captcha.position + 'px' }"
                @mousedown="startDrag"
              >
                <span class="captcha-icon">→</span>
              </div>
            </div>
            <p v-if="captcha.message" class="captcha-message" :class="{ 'valid': captcha.isValid, 'invalid': !captcha.isValid && captcha.message }">{{ captcha.message }}</p>
          </div>
        </div>
        
        <button type="submit" class="login-button" :disabled="!captcha.isValid">
          <span class="button-text">登录</span>
          <span class="button-icon">→</span>
        </button>
        
        <div class="divider"></div>
        
        <div class="social-login">
          <button type="button" class="social-button google">
            <span class="social-icon">G</span>
            <span>使用 Google 登录</span>
          </button>
          <button type="button" class="social-button apple">
            <span class="social-icon">🍎</span>
            <span>使用 Apple 登录</span>
          </button>
        </div>
      </form>
      
      <div class="login-footer">
        <p>还没有账户？ <a href="#" class="register-link" @click.prevent="showRegister">立即注册</a></p>
        <p class="privacy-text">登录即表示您同意我们的<a href="#" @click.prevent="showTerms">服务条款</a>和<a href="#" @click.prevent="showPrivacy">隐私政策</a></p>
      </div>
    </div>
    
    <!-- 注册模态框 -->
    <div v-if="isRegisterModalVisible" class="register-modal-overlay" @click="closeRegister">
      <div class="register-modal" @click.stop>
        <div class="register-header">
          <h2>创建账户</h2>
          <button class="close-button" @click="closeRegister">×</button>
        </div>
        <form class="register-form" @submit.prevent="handleRegister">
          <div class="form-group">
            <div class="input-wrapper">
              <span class="input-icon">👤</span>
              <input 
                type="text" 
                v-model="registerForm.username" 
                class="form-input" 
                placeholder="用户名"
                required
              >
            </div>
          </div>
          <div class="form-group">
            <div class="input-wrapper">
              <span class="input-icon">📧</span>
              <input 
                type="email" 
                v-model="registerForm.email" 
                class="form-input" 
                placeholder="邮箱"
                required
              >
            </div>
          </div>
          <div class="form-group">
            <div class="input-wrapper">
              <span class="input-icon">🔒</span>
              <input 
                type="password" 
                v-model="registerForm.password" 
                class="form-input" 
                placeholder="密码"
                required
              >
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">选择角色</label>
            <div class="role-selector">
              <label class="role-option" :class="{ active: registerForm.role === 'admin' }">
                <input type="radio" v-model="registerForm.role" value="admin">
                <span class="role-icon">👑</span>
                <span class="role-text">管理员</span>
              </label>
              <label class="role-option" :class="{ active: registerForm.role === 'user' }">
                <input type="radio" v-model="registerForm.role" value="user">
                <span class="role-icon">👤</span>
                <span class="role-text">用户</span>
              </label>
            </div>
          </div>
          <button type="submit" class="login-button">
            <span class="button-text">注册</span>
            <span class="button-icon">→</span>
          </button>
        </form>
      </div>
    </div>
    
    <!-- 忘记密码模态框 -->
    <div v-if="isForgotPasswordVisible" class="register-modal-overlay" @click="closeForgotPassword">
      <div class="register-modal" @click.stop>
        <div class="register-header">
          <h2>重置密码</h2>
          <button class="close-button" @click="closeForgotPassword">×</button>
        </div>
        
        <!-- 步骤1：邮箱验证 -->
        <div v-if="forgotPasswordStep === 1">
          <p class="step-description">请输入您的邮箱地址，我们将发送验证码</p>
          <form class="register-form" @submit.prevent="sendVerificationCode">
            <div class="form-group">
              <div class="input-wrapper">
                <span class="input-icon">📧</span>
                <input 
                  type="email" 
                  v-model="forgotPasswordForm.email" 
                  class="form-input" 
                  placeholder="邮箱"
                  required
                >
              </div>
            </div>
            <button type="submit" class="login-button">
              <span class="button-text">发送验证码</span>
              <span class="button-icon">→</span>
            </button>
          </form>
        </div>
        
        <!-- 步骤2：验证码验证 -->
        <div v-if="forgotPasswordStep === 2">
          <p class="step-description">请输入发送到您邮箱的验证码</p>
          <form class="register-form" @submit.prevent="verifyCode">
            <div class="form-group">
              <div class="input-wrapper">
                <span class="input-icon">🔢</span>
                <input 
                  type="text" 
                  v-model="forgotPasswordForm.code" 
                  class="form-input" 
                  placeholder="验证码"
                  required
                  maxlength="6"
                >
              </div>
            </div>
            <button type="submit" class="login-button">
              <span class="button-text">验证</span>
              <span class="button-icon">→</span>
            </button>
          </form>
        </div>
        
        <!-- 步骤3：重置密码 -->
        <div v-if="forgotPasswordStep === 3">
          <p class="step-description">请设置您的新密码</p>
          <form class="register-form" @submit.prevent="resetPassword">
            <div class="form-group">
              <div class="input-wrapper">
                <span class="input-icon">🔒</span>
                <input 
                  type="password" 
                  v-model="forgotPasswordForm.newPassword" 
                  class="form-input" 
                  placeholder="新密码"
                  required
                >
              </div>
            </div>
            <div class="form-group">
              <div class="input-wrapper">
                <span class="input-icon">🔒</span>
                <input 
                  type="password" 
                  v-model="forgotPasswordForm.confirmPassword" 
                  class="form-input" 
                  placeholder="确认新密码"
                  required
                >
              </div>
            </div>
            <p v-if="passwordMismatch" class="validation-error">
              <span class="error-icon">✗</span>
              两次输入的密码不一致
            </p>
            <button type="submit" class="login-button">
              <span class="button-text">重置密码</span>
              <span class="button-icon">→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { login, register } from '../utils/api.js';

export default {
  name: 'LoginView',
  data() {
    return {
      form: {
        username: '',
        password: '',
        role: 'user',
        remember: false
      },
      registerForm: {
        username: '',
        email: '',
        password: '',
        role: 'user'
      },
      isRegisterModalVisible: false,
      isForgotPasswordVisible: false,
      forgotPasswordStep: 1,
      forgotPasswordForm: {
        email: '',
        code: '',
        newPassword: '',
        confirmPassword: ''
      },
      passwordMismatch: false,
      showRememberMeError: false,
      usernameTouched: false,
      passwordTouched: false,
      validation: {
        username: {
          valid: true,
          message: ''
        },
        password: {
          valid: true,
          message: ''
        }
      },
      captcha: {
        isDragging: false,
        position: 0,
        targetPosition: Math.floor(Math.random() * 200) + 50,
        isValid: false,
        message: ''
      },
      particles: [],
      meteors: [],
      mouseX: 0.5,
      mouseY: 0.5,
      animationFrame: null,
      lastTime: 0,
      isLongPress: false,
      longPressTimer: null,
      rotateTimer: null,
      isRotating: false,
      rotationAngle: 0,
      particleTrails: []
    }
  },
  mounted() {
    this.createParticles();
    this.startMeteorShower();
    this.startAnimationLoop();
  },
  beforeUnmount() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    if (this.meteorInterval) {
      clearInterval(this.meteorInterval);
    }
  },
  methods: {
    async handleLogin() {
      // 移除"记住我"的强制要求
      this.showRememberMeError = false;
      
      if (this.validateForm()) {
        try {
          const result = await login(this.form.username, this.form.password, this.form.role);
          if (result.success) {
            console.log('登录成功:', result.user);
            // 将用户信息保存到localStorage
            localStorage.setItem('currentUser', JSON.stringify(result.user));
            // 登录成功后跳转到首页
            this.$router.push('/homepage');
          } else {
            alert(result.message);
          }
        } catch (error) {
          console.error('登录失败:', error);
          alert('登录失败，请稍后重试');
        }
      }
    },
    validateForm() {
      return this.form.username && this.form.password;
    },
    handleUsernameBlur() {
      this.usernameTouched = true;
    },
    handlePasswordBlur() {
      this.passwordTouched = true;
    },
    showTerms() {
      this.$router.push('/terms');
    },
    showPrivacy() {
      this.$router.push('/privacy');
    },
    showForgotPassword() {
      this.isForgotPasswordVisible = true;
      this.forgotPasswordStep = 1;
      this.forgotPasswordForm = {
        email: '',
        code: '',
        newPassword: '',
        confirmPassword: ''
      };
      this.passwordMismatch = false;
    },
    closeForgotPassword() {
      this.isForgotPasswordVisible = false;
    },
    sendVerificationCode() {
      console.log('发送验证码到:', this.forgotPasswordForm.email);
      // 模拟发送验证码
      this.forgotPasswordStep = 2;
    },
    verifyCode() {
      console.log('验证验证码:', this.forgotPasswordForm.code);
      // 模拟验证验证码
      this.forgotPasswordStep = 3;
    },
    resetPassword() {
      if (this.forgotPasswordForm.newPassword !== this.forgotPasswordForm.confirmPassword) {
        this.passwordMismatch = true;
        return;
      }
      this.passwordMismatch = false;
      console.log('重置密码:', this.forgotPasswordForm.newPassword);
      // 模拟重置密码成功
      alert('密码重置成功！');
      this.closeForgotPassword();
    },
    startDrag(e) {
      e.preventDefault();
      this.captcha.isDragging = true;
      document.addEventListener('mousemove', this.onDrag);
      document.addEventListener('mouseup', this.endDrag);
    },
    onDrag(e) {
      if (!this.captcha.isDragging) return;
      e.preventDefault();
      const slider = this.$refs.captchaSlider;
      if (!slider) return;
      const rect = slider.getBoundingClientRect();
      let position = e.clientX - rect.left;
      position = Math.max(0, Math.min(position, rect.width - 40));
      this.captcha.position = position;
    },
    endDrag() {
      this.captcha.isDragging = false;
      document.removeEventListener('mousemove', this.onDrag);
      document.removeEventListener('mouseup', this.endDrag);
      
      if (Math.abs(this.captcha.position - this.captcha.targetPosition) < 15) {
        this.captcha.isValid = true;
        this.captcha.message = '验证成功';
      } else {
        this.captcha.isValid = false;
        this.captcha.message = '验证失败，请重试';
        setTimeout(() => {
          this.captcha.position = 0;
          this.captcha.targetPosition = Math.floor(Math.random() * 200) + 50;
          this.captcha.message = '';
        }, 1000);
      }
    },
    resetCaptcha() {
      this.captcha.position = 0;
      this.captcha.targetPosition = Math.floor(Math.random() * 200) + 50;
      this.captcha.isValid = false;
      this.captcha.message = '';
    },
    handleMouseMove(e) {
      this.mouseX = e.clientX / window.innerWidth;
      this.mouseY = e.clientY / window.innerHeight;
      
      clearTimeout(this.mouseTimer);
      this.mouseTimer = setTimeout(() => {
        this.mouseX = 0.5;
        this.mouseY = 0.5;
      }, 100);
    },
    handleMouseLeave() {
      this.mouseX = 0.5;
      this.mouseY = 0.5;
    },
    startAnimationLoop() {
      const animate = (currentTime) => {
        if (!this.lastTime) this.lastTime = currentTime;
        const deltaTime = (currentTime - this.lastTime) * 0.001;
        this.lastTime = currentTime;
        
        this.updateBackground(deltaTime);
        this.animationFrame = requestAnimationFrame(animate);
      };
      animate(0);
    },
    updateBackground(deltaTime) {
      // 减少DOM操作，使用缓存的元素引用
      if (!this.cachedElements) {
        this.cachedElements = {
          circles: document.querySelectorAll('.art-circle'),
          rings: document.querySelectorAll('.orbit-ring'),
          celestialBodies: document.querySelectorAll('.celestial-body'),
          lightRays: document.querySelector('.light-rays')
        };
      }
      
      const { circles, rings, celestialBodies, lightRays } = this.cachedElements;
      
      const targetX = (this.mouseX - 0.5) * 150;
      const targetY = (this.mouseY - 0.5) * 150;
      const time = Date.now() * 0.0001;
      
      // 更新流星位置
      this.updateMeteors(deltaTime);
      
      // 更新粒子旋转（即使鼠标静止也要更新）
      this.updateParticleRotation(deltaTime);
      
      // 优化：使用requestAnimationFrame的时间间隔，减少不必要的计算
      if (!this.lastUpdateTime || Date.now() - this.lastUpdateTime > 30) {
        // 艺术圆圈动画
        circles.forEach((circle, index) => {
          const speed = (index + 1) * 0.3;
          const x = targetX * speed * 0.3 + Math.sin(time * (index + 1) * 0.3) * 15;
          const y = targetY * speed * 0.3 + Math.cos(time * (index + 1) * 0.2) * 15;
          const scale = 1 + Math.sin(time * (index + 1) * 0.15) * 0.08;
          circle.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        });
        
        // 环绕装饰动画（星轨效果）
        rings.forEach((ring, index) => {
          const speed = (index + 1) * 0.2;
          const x = targetX * speed * 0.15;
          const y = targetY * speed * 0.15;
          const rotate = time * (index + 1) * 0.2;
          const scale = 1 + Math.sin(time * (index + 1) * 0.08) * 0.03;
          ring.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
        });
        
        // 天体跟随鼠标移动
        celestialBodies.forEach((body, index) => {
          const speed = (index + 1) * 0.1;
          const x = targetX * speed * 0.2;
          const y = targetY * speed * 0.2;
          // 保存原始旋转角度
          const originalTransform = body.style.transform || '';
          const rotateMatch = originalTransform.match(/rotate\(([^)]+)\)/);
          const rotation = rotateMatch ? rotateMatch[1] : '0deg';
          body.style.transform = `translate(${x}px, ${y}px) rotate(${rotation})`;
        });
        
        // 光线效果跟随鼠标
        if (lightRays) {
          const lightX = (this.mouseX - 0.5) * 50;
          const lightY = (this.mouseY - 0.5) * 50;
          lightRays.style.transform = `translate(${lightX}px, ${lightY}px)`;
          lightRays.style.background = `radial-gradient(circle at ${this.mouseX * 100}% ${this.mouseY * 100}%, rgba(102, 126, 234, 0.15) 0%, transparent 60%)`;
        }
        
        this.lastUpdateTime = Date.now();
      }
    },
    createParticles() {
      const container = this.$refs.particlesContainer;
      if (!container) return;
      
      container.innerHTML = '';
      this.particles = [];
      
      // 增加粒子数量以增强星辰感
      for (let i = 0; i < 150; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 2 + 0.5;
        const colors = ['#ffffff', '#f0f0f0', '#e0e0e0', '#d0d0d0', '#c0c0c0'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 3;
        const opacity = Math.random() * 0.8 + 0.2;
        
        particle.style.cssText = `
          position: absolute;
          left: ${x}%;
          top: ${y}%;
          width: ${size}px;
          height: ${size}px;
          background: ${color};
          border-radius: 50%;
          opacity: ${opacity};
          animation: starTwinkle ${duration}s ease-in-out infinite;
          animation-delay: ${delay}s;
          box-shadow: 0 0 ${size * 3}px ${color};
        `;
        
        container.appendChild(particle);
        this.particles.push(particle);
      }
    },
    createMeteors() {
      const container = this.$refs.meteorShower;
      if (!container) return;
      
      // 创建流星
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          // 随机初始位置（整个屏幕范围内）
          const startX = Math.random() * 100;
          const startY = Math.random() * 100;
          
          // 随机流星大小和速度
          const size = Math.random() * 3 + 2;
          const speed = Math.random() * 2 + 1; // 移动速度
          const tailLength = Math.random() * 100 + 150;
          
          // 创建流星元素
          const meteor = document.createElement('div');
          meteor.className = 'meteor';
          
          // 创建流星头部
          const head = document.createElement('div');
          head.className = 'meteor-head';
          head.style.cssText = `
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: ${size}px;
            height: ${size}px;
            background: #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 10px 2px #ffffff;
            z-index: 2;
          `;
          
          // 创建流星尾巴
          const tail = document.createElement('div');
          tail.className = 'meteor-tail';
          tail.style.cssText = `
            position: absolute;
            top: 50%;
            left: ${size}px;
            width: ${tailLength}px;
            height: ${size * 0.5}px;
            background: linear-gradient(to right, rgba(255, 255, 255, 0.8), transparent);
            border-radius: 50%;
            transform: translateY(-50%);
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
            z-index: 1;
          `;
          
          // 组装流星
          meteor.appendChild(tail);
          meteor.appendChild(head);
          container.appendChild(meteor);
          
          // 添加到流星数组
          this.meteors.push({
            element: meteor,
            x: startX,
            y: startY,
            size: size,
            speed: speed,
            tailLength: tailLength,
            age: 0,
            maxAge: 10 // 最大存在时间（秒）
          });
        }, i * 1500);
      }
    },
    startMeteorShower() {
      // 立即创建一批流星
      this.createMeteors();
      // 定期创建新的流星
      this.meteorInterval = setInterval(() => {
        this.createMeteors();
      }, 3000);
    },
    updateMeteors(deltaTime) {
      const container = this.$refs.meteorShower;
      if (!container) return;
      
      // 更新流星位置
      this.meteors = this.meteors.filter(meteor => {
        // 更新流星位置（向左下方移动）
        meteor.x -= meteor.speed * deltaTime * 10;
        meteor.y += meteor.speed * deltaTime * 10;
        meteor.age += deltaTime;
        
        // 检查流星是否超出屏幕或达到最大年龄
        if (meteor.x < -20 || meteor.y > 120 || meteor.age > meteor.maxAge) {
          // 移除流星元素
          if (meteor.element.parentNode) {
            meteor.element.parentNode.removeChild(meteor.element);
          }
          return false;
        }
        
        // 更新流星元素位置
        meteor.element.style.cssText = `
          position: absolute;
          left: ${meteor.x}%;
          top: ${meteor.y}%;
          width: ${meteor.tailLength + meteor.size}px;
          height: ${meteor.size}px;
          pointer-events: none;
          transform: rotate(-45deg);
        `;
        
        return true;
      });
    },
    handleMouseDown(e) {
      // 检查鼠标是否在登录框以外
      const loginForm = document.querySelector('.login-form-wrapper');
      const rect = loginForm.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        return;
      }
      
      // 开始长按计时
      if (!this.isLongPress && !this.longPressTimer) {
        this.longPressTimer = setTimeout(() => {
          this.isLongPress = true;
          this.isRotating = true;
          this.rotationAngle = 0;
          
          // 初始化粒子轨迹
          this.particleTrails = this.particles.map((particle, index) => {
            const rect = particle.getBoundingClientRect();
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const particleX = rect.left + rect.width / 2;
            const particleY = rect.top + rect.height / 2;
            const distance = Math.sqrt(Math.pow(particleX - centerX, 2) + Math.pow(particleY - centerY, 2));
            const angle = Math.atan2(particleY - centerY, particleX - centerX);
            
            return {
              particle: particle,
              distance: distance,
              angle: angle,
              positions: []
            };
          });
        }, 1000); // 长按时间设置为1秒，符合要求
      }
      
      // 如果已经开始旋转，重置旋转计时器
      if (this.isRotating) {
        if (this.rotateTimer) {
          clearTimeout(this.rotateTimer);
        }
        this.rotateTimer = setTimeout(() => {
          this.isRotating = false;
          this.isLongPress = false;
        }, 500); // 500毫秒内没有新的长按事件，就停止旋转
      }
    },
    handleMouseUp() {
      // 清除长按计时器
      if (this.longPressTimer) {
        clearTimeout(this.longPressTimer);
        this.longPressTimer = null;
      }
      
      // 清除旋转计时器
      if (this.rotateTimer) {
        clearTimeout(this.rotateTimer);
        this.rotateTimer = null;
      }
      
      // 立即停止旋转
      this.isLongPress = false;
      this.isRotating = false;
    },
    handleMouseMove(e) {
      // 更新鼠标位置
      this.mouseX = e.clientX / window.innerWidth;
      this.mouseY = e.clientY / window.innerHeight;
    },
    updateParticleRotation(deltaTime) {
      if (!this.isRotating) {
        // 旋转停止时，清除旧轨迹
        const oldTrails = document.querySelectorAll('.particle-trail');
        oldTrails.forEach(trail => trail.remove());
        return;
      }
      
      // 更新旋转角度
      this.rotationAngle += deltaTime * 0.3; // 降低旋转速度，减少卡顿
      
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      
      // 更新粒子位置和轨迹
      this.particleTrails.forEach(trail => {
        // 计算新位置
        const newAngle = trail.angle + this.rotationAngle;
        const newX = centerX + Math.cos(newAngle) * trail.distance;
        const newY = centerY + Math.sin(newAngle) * trail.distance;
        
        // 更新粒子位置，确保中心对准新位置
        const rect = trail.particle.getBoundingClientRect();
        const size = rect.width;
        trail.particle.style.left = `${((newX - size / 2) / window.innerWidth) * 100}%`;
        trail.particle.style.top = `${((newY - size / 2) / window.innerHeight) * 100}%`;
        
        // 记录位置用于轨迹（保留更多点，增加轨迹长度）
        trail.positions.push({
          x: newX,
          y: newY,
          time: Date.now()
        });
        
        // 移除超过六秒的位置，延长轨迹持续时间
        const sixSecondsAgo = Date.now() - 6000;
        trail.positions = trail.positions.filter(pos => pos.time > sixSecondsAgo);
        
        // 限制位置点数量，提高性能
        if (trail.positions.length > 50) {
          trail.positions = trail.positions.slice(-50);
        }
      });
      
      // 渲染轨迹
      this.renderParticleTrails();
    },
    renderParticleTrails() {
      // 清除旧轨迹
      const oldTrails = document.querySelectorAll('.particle-trail');
      oldTrails.forEach(trail => trail.remove());
      
      // 渲染新轨迹
      this.particleTrails.forEach(trail => {
        if (trail.positions.length < 2) return;
        
        const container = this.$refs.particlesContainer;
        if (!container) return;
        
        // 只使用最近的几个点来创建轨迹，减少DOM元素
        const recentPositions = trail.positions.slice(-5);
        
        for (let i = 0; i < recentPositions.length - 1; i++) {
          const pos1 = recentPositions[i];
          const pos2 = recentPositions[recentPositions.length - 1]; // 当前位置
          
          // 计算方向和距离
          const dx = pos2.x - pos1.x;
          const dy = pos2.y - pos1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const angle = Math.atan2(dy, dx) * 180 / Math.PI;
          
          // 计算透明度（根据距离，越远越透明）
          const maxDistance = 1500; // 增加尾巴长度到1500像素，是原来的5倍
          const opacity = Math.max(0, 1 - distance / maxDistance);
          
          // 创建轨迹元素
          const trailElement = document.createElement('div');
          trailElement.className = 'particle-trail';
          trailElement.style.cssText = `
            position: absolute;
            left: ${pos1.x}px;
            top: ${pos1.y}px;
            width: ${distance}px;
            height: 1px;
            background: linear-gradient(to right, rgba(255, 255, 255, ${opacity * 0.8}), rgba(255, 255, 255, 0));
            transform-origin: left center;
            transform: rotate(${angle}deg);
            pointer-events: none;
            z-index: 1;
            box-shadow: 0 0 4px 1px rgba(255, 255, 255, ${opacity * 0.3});
          `;
          
          container.appendChild(trailElement);
        }
      });
    },
    showRegister() {
      this.isRegisterModalVisible = true;
    },
    closeRegister() {
      this.isRegisterModalVisible = false;
    },
    async handleRegister() {
      try {
        const result = await register(
          this.registerForm.username,
          this.registerForm.email,
          this.registerForm.password,
          this.registerForm.role
        );
        if (result.success) {
          console.log('注册成功:', result);
          alert('注册成功，请登录');
          this.isRegisterModalVisible = false;
        } else {
          alert('注册失败: ' + result.error);
        }
      } catch (error) {
        console.error('注册失败:', error);
        alert('注册失败，请稍后重试');
      }
    }
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.login-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #0a0a15;
  overflow: hidden;
  cursor: default;
}

.art-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.art-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.7;
  transition: transform 0.5s ease-out;
}

.circle-1 {
  width: 600px;
  height: 600px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  top: -200px;
  left: -200px;
}

.circle-2 {
  width: 500px;
  height: 500px;
  background: linear-gradient(135deg, #f093fb, #f5576c);
  bottom: -150px;
  right: -150px;
}

.circle-3 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
  top: 40%;
  right: 5%;
}

.circle-4 {
  width: 350px;
  height: 350px;
  background: linear-gradient(135deg, #43e97b, #38f9d7);
  top: 10%;
  right: 25%;
}

.circle-5 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #fa709a, #fee140);
  bottom: 15%;
  left: 10%;
}

.art-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 1;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(40px, 40px);
  }
}

.particles-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.particle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

@keyframes starTwinkle {
  0%, 100% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0.2;
  }
  25% {
    transform: translateY(-2px) translateX(1px) scale(1.5);
    opacity: 1;
  }
  50% {
    transform: translateY(-1px) translateX(-1px) scale(1);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-3px) translateX(0.5px) scale(1.3);
    opacity: 0.8;
  }
}

.light-rays {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 50%, rgba(102, 126, 234, 0.15) 0%, transparent 60%);
  z-index: 1;
  animation: lightPulse 4s ease-in-out infinite;
  transition: transform 0.5s ease-out, background 0.5s ease-out;
}

@keyframes lightPulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.05);
  }
}

.orbit-ring {
  position: absolute;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: transform 0.5s ease-out;
  background: radial-gradient(circle, transparent 98%, rgba(255, 255, 255, 0.2) 99%, rgba(255, 255, 255, 0.1) 100%);
  box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
}

.ring-1 {
  width: 500px;
  height: 500px;
  top: 50%;
  left: 50%;
  margin-top: -250px;
  margin-left: -250px;
}

.ring-2 {
  width: 700px;
  height: 700px;
  top: 50%;
  left: 50%;
  margin-top: -350px;
  margin-left: -350px;
}

.ring-3 {
  width: 900px;
  height: 900px;
  top: 50%;
  left: 50%;
  margin-top: -450px;
  margin-left: -450px;
}

.solar-system {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.celestial-body {
  position: absolute;
  border-radius: 50%;
  animation: rotate 30s linear infinite;
}

.sun {
  width: 80px;
  height: 80px;
  background: radial-gradient(circle, #ffd700, #ff8c00, #ff4500);
  top: 10%;
  right: 15%;
  box-shadow: 0 0 80px rgba(255, 215, 0, 0.9), 0 0 120px rgba(255, 140, 0, 0.6);
  animation: rotate 60s linear infinite, sunPulse 4s ease-in-out infinite;
}

@keyframes sunPulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 80px rgba(255, 215, 0, 0.9), 0 0 120px rgba(255, 140, 0, 0.6);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 90px rgba(255, 215, 0, 1), 0 0 150px rgba(255, 140, 0, 0.8);
  }
}

.earth {
  width: 30px;
  height: 30px;
  background: radial-gradient(circle at 30% 70%, #1e90ff, #228b22, #1e90ff);
  top: 60%;
  left: 10%;
  box-shadow: 0 0 25px rgba(30, 144, 255, 0.7);
  animation: rotate 20s linear infinite reverse, earthRotate 10s linear infinite;
  position: relative;
}

.earth::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, transparent 48%, rgba(0, 0, 0, 0.1) 49%, rgba(0, 0, 0, 0.1) 51%, transparent 52%);
  border-radius: 50%;
}

@keyframes earthRotate {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 30px 30px;
  }
}

.moon {
  width: 12px;
  height: 12px;
  background: radial-gradient(circle, #d3d3d3, #a9a9a9, #808080);
  top: 55%;
  left: 15%;
  box-shadow: 0 0 15px rgba(211, 211, 211, 0.7);
  animation: rotate 10s linear infinite, moonRotate 5s linear infinite;
  position: relative;
}

.moon::before {
  content: '';
  position: absolute;
  top: 20%;
  left: 30%;
  width: 2px;
  height: 2px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  box-shadow: 1px 1px 0 rgba(0, 0, 0, 0.2), -1px -1px 0 rgba(0, 0, 0, 0.2), 3px 3px 0 rgba(0, 0, 0, 0.2);
}

@keyframes moonRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.jupiter {
  width: 50px;
  height: 50px;
  background: radial-gradient(circle, #d2691e, #cd853f, #deb887);
  top: 20%;
  left: 20%;
  box-shadow: 0 0 35px rgba(210, 105, 30, 0.7);
  animation: rotate 40s linear infinite, jupiterStripes 15s linear infinite;
  position: absolute;
}

.jupiter::before {
  content: '';
  position: absolute;
  top: 30%;
  left: 20%;
  width: 12px;
  height: 8px;
  background: rgba(255, 0, 0, 0.7);
  border-radius: 50%;
  box-shadow: 0 0 12px rgba(255, 0, 0, 0.9);
}

.jupiter::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent 48%, rgba(0, 0, 0, 0.1) 49%, rgba(0, 0, 0, 0.1) 51%, transparent 52%),
              linear-gradient(0deg, transparent 48%, rgba(0, 0, 0, 0.05) 49%, rgba(0, 0, 0, 0.05) 51%, transparent 52%);
  border-radius: 50%;
}

@keyframes jupiterStripes {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 50px 50px;
  }
}

.saturn {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #daa520, #f4a460);
  bottom: 10%;
  right: 20%;
  box-shadow: 0 0 25px rgba(218, 165, 32, 0.6);
  animation-duration: 50s;
  animation-direction: reverse;
  position: absolute;
}

.saturn-rings {
  position: absolute;
  width: 80px;
  height: 16px;
  background: transparent;
  border: 3px solid rgba(218, 165, 32, 0.8);
  border-top: 0;
  border-bottom: 0;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 15px rgba(218, 165, 32, 0.6);
  opacity: 0.8;
}

.saturn-rings::before {
  content: '';
  position: absolute;
  width: 60px;
  height: 12px;
  background: transparent;
  border: 2px solid rgba(218, 165, 32, 0.6);
  border-top: 0;
  border-bottom: 0;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 10px rgba(218, 165, 32, 0.4);
}

.saturn-rings::after {
  content: '';
  position: absolute;
  width: 40px;
  height: 8px;
  background: transparent;
  border: 1px solid rgba(218, 165, 32, 0.4);
  border-top: 0;
  border-bottom: 0;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 5px rgba(218, 165, 32, 0.3);
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}



.meteor-shower {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

.meteor-container {
  position: absolute;
  pointer-events: none;
}

.meteor-head {
  position: absolute;
  border-radius: 50%;
  box-shadow: 0 0 10px 2px #ffffff;
}

.meteor-tail {
  position: absolute;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
}



.login-form-wrapper {
  position: relative;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
  padding: 20px;
  width: 100%;
  max-width: 350px;
  z-index: 2;
  animation: slideIn 0.8s ease-out;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.login-form-wrapper:hover {
  transform: translateY(-3px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.15);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.logo-container {
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
}

.logo-shape {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  animation: pulse 3s ease-in-out infinite;
  position: relative;
  overflow: hidden;
}

.logo-shape:before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transform: rotate(45deg);
  animation: shine 4s ease-in-out infinite;
}

@keyframes shine {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) rotate(45deg);
  }
}

.logo-text {
  font-size: 30px;
  font-weight: bold;
  color: white;
  font-family: 'Arial', sans-serif;
  position: relative;
  z-index: 1;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 8px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.login-subtitle {
  font-size: 14px;
  color: #666;
  line-height: 1.4;
}

.form-group {
  margin-bottom: 15px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.validation-hint {
  font-size: 11px;
  color: #999;
  margin-top: 5px;
  margin-bottom: 5px;
  line-height: 1.3;
}

.validation-error {
  font-size: 11px;
  color: #f5576c;
  margin-top: 5px;
  margin-bottom: 0;
  line-height: 1.3;
  display: flex;
  align-items: center;
}

.error-icon {
  margin-right: 5px;
  font-size: 12px;
}

.captcha-container {
  margin-top: 10px;
}

.captcha-slider {
  position: relative;
  width: 100%;
  height: 40px;
  background: #f8f9fa;
  border-radius: 20px;
  border: 1px solid #e0e0e0;
  overflow: hidden;
  cursor: pointer;
}

.captcha-track {
  position: relative;
  width: 100%;
  height: 100%;
}

.captcha-target {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  background: rgba(102, 126, 234, 0.2);
  border: 2px dashed #667eea;
  border-radius: 50%;
  z-index: 1;
}

.captcha-progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 20px;
  transition: width 0.1s ease;
  z-index: 2;
}

.captcha-handle {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  background: white;
  border: 2px solid #667eea;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  z-index: 3;
  cursor: grab;
}

.captcha-handle.dragging {
  cursor: grabbing;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.5);
  transform: translateY(-50%) scale(1.05);
}

.captcha-handle.valid {
  background: #43e97b;
  border-color: #43e97b;
  box-shadow: 0 4px 12px rgba(67, 233, 123, 0.5);
}

.captcha-icon {
  font-size: 16px;
  color: #667eea;
  transition: color 0.3s ease;
}

.captcha-handle.valid .captcha-icon {
  color: white;
}

.captcha-message {
  font-size: 11px;
  margin-top: 8px;
  line-height: 1.3;
  text-align: center;
}

.captcha-message.valid {
  color: #43e97b;
}

.captcha-message.invalid {
  color: #f5576c;
}

.input-wrapper {
  position: relative;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
  overflow: hidden;
}

.input-wrapper:focus-within {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  background: white;
}

.input-wrapper.valid {
  border-color: #43e97b;
  box-shadow: 0 0 0 3px rgba(67, 233, 123, 0.1);
}

.input-wrapper.invalid {
  border-color: #f5576c;
  box-shadow: 0 0 0 3px rgba(245, 87, 108, 0.1);
}

.form-input:focus {
  outline: none;
}

.input-wrapper:before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
  transition: left 0.5s ease;
}

.input-wrapper:focus-within:before {
  left: 100%;
}

.input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: #999;
  transition: color 0.3s ease;
  z-index: 1;
}

.input-wrapper:focus-within .input-icon {
  color: #667eea;
}

.form-input {
  width: 100%;
  padding: 14px 14px 14px 45px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  background: transparent;
  transition: all 0.3s ease;
  z-index: 2;
  position: relative;
}

.form-input:focus {
  outline: none;
}

.role-selector {
  display: flex;
  gap: 10px;
}

.role-option {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 14px 10px;
  background: #f8f9fa;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.role-option:hover {
  border-color: #667eea;
  background: white;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
}

.role-option.active {
  border-color: #667eea;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
}

.role-option input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.role-icon {
  font-size: 20px;
  margin-bottom: 5px;
  transition: transform 0.3s ease;
}

.role-option:hover .role-icon {
  transform: scale(1.05);
}

.role-text {
  font-size: 12px;
  font-weight: 500;
  color: #333;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.remember-me {
  display: flex;
  align-items: center;
  cursor: pointer;
  position: relative;
}

.remember-me input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  height: 18px;
  width: 18px;
  background-color: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-right: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.remember-me:hover .checkmark {
  background-color: #e9ecef;
}

.remember-me input:checked ~ .checkmark {
  background-color: #667eea;
  border-color: #667eea;
}

.checkmark:after {
  content: "";
  position: absolute;
  display: none;
  left: 6px;
  top: 3px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  animation: checkmark 0.3s ease;
}

@keyframes checkmark {
  0% {
    transform: rotate(0deg) scale(0);
  }
  100% {
    transform: rotate(45deg) scale(1);
  }
}

.remember-me input:checked ~ .checkmark:after {
  display: block;
}

.label-text {
  font-size: 13px;
  color: #666;
}

.forgot-password {
  font-size: 13px;
  color: #667eea;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
}

.forgot-password:hover {
  color: #764ba2;
}

.forgot-password:after {
  content: '';
  position: absolute;
  width: 100%;
  height: 1px;
  bottom: -2px;
  left: 0;
  background-color: #667eea;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.forgot-password:hover:after {
  transform: scaleX(1);
}

.login-button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

.login-button:before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.login-button:hover:before {
  left: 100%;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.4);
}

.login-button:active {
  transform: translateY(0);
}

.login-button:disabled {
  background: #e0e0e0;
  cursor: not-allowed;
  box-shadow: none;
}

.login-button:disabled:hover {
  transform: none;
  box-shadow: none;
}

.login-button:disabled:before {
  display: none;
}

.button-icon {
  font-size: 16px;
  transition: transform 0.3s ease;
  position: relative;
  z-index: 1;
}

.login-button:hover .button-icon {
  transform: translateX(4px);
}

.button-text {
  position: relative;
  z-index: 1;
}

.divider {
  position: relative;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e0e0e0, transparent);
  margin: 20px 0;
}

.social-login {
  display: flex;
  gap: 12px;
}

.social-button {
  flex: 1;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  position: relative;
  overflow: hidden;
}

.social-button:before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.05), transparent);
  transition: left 0.5s ease;
}

.social-button:hover:before {
  left: 100%;
}

.social-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.social-button.google {
  border-color: #4285f4;
  color: #4285f4;
}

.social-button.apple {
  border-color: #000;
  color: #000;
}

.social-icon {
  font-size: 16px;
  font-weight: bold;
  position: relative;
  z-index: 1;
}

.login-footer {
  text-align: center;
  font-size: 13px;
  color: #666;
  margin-top: 20px;
}

.register-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
}

.register-link:hover {
  color: #764ba2;
}

.register-link:after {
  content: '';
  position: absolute;
  width: 100%;
  height: 1px;
  bottom: -2px;
  left: 0;
  background-color: #667eea;
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.register-link:hover:after {
  transform: scaleX(1);
}

.privacy-text {
  margin-top: 12px;
  font-size: 11px;
  color: #999;
  line-height: 1.3;
}

.privacy-text a {
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s ease;
}

.privacy-text a:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-form-wrapper {
    padding: 30px 20px;
    margin: 0 15px;
    max-width: calc(100% - 30px);
  }
  
  .login-title {
    font-size: 24px;
  }
  
  .role-selector {
    flex-direction: column;
    gap: 8px;
  }
  
  .role-option {
    flex-direction: row;
    justify-content: center;
    gap: 8px;
    padding: 10px;
  }
  
  .role-icon {
    margin-bottom: 0;
  }
  
  .social-login {
    flex-direction: column;
  }
  
  .art-circle {
    transform: scale(0.6);
  }
  
  .orbit-ring {
    transform: scale(0.5);
  }
  
  .particles-container {
    display: none;
  }
  
  .register-modal {
    margin: 0 15px;
    max-width: calc(100% - 30px);
  }
}

/* 注册模态框样式 */
.register-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.register-modal {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  padding: 20px;
  width: 100%;
  max-width: 350px;
  animation: slideIn 0.5s ease;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.register-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.register-header h2 {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0;
}

.close-button {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
  transition: color 0.3s ease;
}

.close-button:hover {
  color: #333;
}

.register-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.step-description {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
  line-height: 1.5;
}

.remember-me-error {
  margin-top: 10px;
  margin-bottom: 10px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>