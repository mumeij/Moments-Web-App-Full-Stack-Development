// 注册用户
export async function register(username, email, password, role) {
  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, email, password, role })
    });
    return await response.json();
  } catch (error) {
    console.error('注册失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 登录验证
export async function login(username, password, role) {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password, role })
    });
    return await response.json();
  } catch (error) {
    console.error('登录失败:', error);
    return { success: false, message: '网络错误，请稍后重试' };
  }
}

// ========== 朋友圈功能API ==========

// 发布动态
export async function createPost(userId, content, imageFile) {
  try {
    const formData = new FormData();
    formData.append('user_id', userId);
    formData.append('content', content);
    if (imageFile) {
      formData.append('image', imageFile);
    }

    const response = await fetch('/api/posts', {
      method: 'POST',
      body: formData
    });
    return await response.json();
  } catch (error) {
    console.error('发布动态失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 获取已通过审核的动态列表
export async function getPosts(page = 1, limit = 10, userId = null) {
  try {
    let url = `/api/posts?page=${page}&limit=${limit}`;
    if (userId) {
      url += `&user_id=${userId}`;
    }
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error('获取动态列表失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 获取用户自己的动态
export async function getUserPosts(userId) {
  try {
    const response = await fetch(`/api/posts/user/${userId}`);
    return await response.json();
  } catch (error) {
    console.error('获取用户动态失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 获取待审核的动态列表（管理员用）
export async function getPendingPosts() {
  try {
    const response = await fetch('/api/posts/pending');
    return await response.json();
  } catch (error) {
    console.error('获取待审核动态失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 审核动态
export async function reviewPost(postId, status) {
  try {
    const response = await fetch(`/api/posts/${postId}/review`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    });
    return await response.json();
  } catch (error) {
    console.error('审核动态失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 删除动态
export async function deletePost(postId, userId, role) {
  try {
    const response = await fetch(`/api/posts/${postId}?user_id=${userId}&role=${role}`, {
      method: 'DELETE'
    });
    return await response.json();
  } catch (error) {
    console.error('删除动态失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}

// 点赞/取消点赞
export async function toggleLike(postId, userId) {
  try {
    const response = await fetch(`/api/posts/${postId}/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ user_id: userId })
    });
    return await response.json();
  } catch (error) {
    console.error('点赞操作失败:', error);
    return { success: false, error: '网络错误，请稍后重试' };
  }
}
