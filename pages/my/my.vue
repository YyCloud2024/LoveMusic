<template>
  <RemoveTheDefaultNavigationBarHeight></RemoveTheDefaultNavigationBarHeight>

  <view class="my-container">
    <!-- 用户卡片 -->
    <view class="user-card">
      <view class="user-avatar">
        <image src="/static/images/cp.png" mode="aspectFill"></image>
      </view>
      <view class="user-info">
        <text class="user-name">{{ userName }}</text>
        <text class="user-desc">爱音乐，爱生活</text>
      </view>
    </view>

    <!-- 设置列表 -->
    <view class="settings-list">
      <view class="settings-item" @click="handleVersionClick">
        <view class="item-icon">
          <text class="iconfont icon-banben"></text>
        </view>
        <view class="item-content">
          <text class="item-title">软件版本</text>
          <text class="item-value">{{ appVersion }}</text>
        </view>
        <view class="item-arrow">
          <text class="iconfont icon-arrow-right"></text>
        </view>
      </view>
    </view>
  </view>

  <!-- 引入版本检查组件 -->
  <VersionChecker ref="versionChecker" :currentVersion="appVersion" @update-completed="onUpdateCompleted" @update-failed="onUpdateFailed"></VersionChecker>

  <MyTabbar></MyTabbar>
</template>

<script setup>
// 导入所需的API和组件
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app'
import VersionChecker from '@/components/VersionChecker/VersionChecker.vue';

// 默认用户名和版本号
const userName = ref('爱音乐群众');
const appVersion = ref('');
const versionChecker = ref(null);

onLoad(() => {
  uni.hideTabBar();
  getAppVersion();
});

/**
 * 获取应用版本信息
 */
const getAppVersion = () => {
  try {
    const systemInfo = uni.getSystemInfoSync();
    console.log("当前系统: ", systemInfo);
    if (systemInfo.uniPlatform == 'app') {
      appVersion.value = systemInfo.appWgtVersion;
    } else if (systemInfo.uniPlatform == 'web') {
      appVersion.value = systemInfo.appVersion;
    }
  } catch (e) {
    console.error('获取系统信息失败:', e);
    appVersion.value = '1.0.0';
  }
};

/**
 * 处理版本信息点击事件
 */
const handleVersionClick = () => {
  if (versionChecker.value) {
    versionChecker.value.checkVersionUpdate();
  }
};

/**
 * 更新完成回调
 */
const onUpdateCompleted = () => {
  console.log('更新完成');
  // 可以在这里添加更新完成后的逻辑
};

/**
 * 更新失败回调
 */
const onUpdateFailed = (err) => {
  console.error('更新失败:', err);
  // 可以在这里添加更新失败后的逻辑
};
</script>

// 保留原有的样式，移除进度条相关样式
<style lang="scss" scoped>
.my-container {
  min-height: 100vh;
  background-color: #f8f9fa;
  padding: 30rpx;
  box-sizing: border-box;
}

.user-card {
  background: linear-gradient(135deg, #4096ff, #73c0fc);
  border-radius: 20rpx;
  padding: 40rpx;
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.5s ease-in-out;
}

.user-avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 30rpx;
  overflow: hidden;
}

.user-avatar image {
  width: 100%;
  height: 100%;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 40rpx;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10rpx;
  display: block;
}

.user-desc {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.settings-list {
  background-color: #fff;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.settings-item {
  display: flex;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: background-color 0.2s;
}

.settings-item:hover {
  background-color: #f5f5f5;
}

.item-icon {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 20rpx;
  color: #4096ff;
}

.icon-version {
  font-size: 40rpx;
}

.item-content {
  flex: 1;
}

.item-title {
  font-size: 32rpx;
  color: #333;
}

.item-value {
  font-size: 28rpx;
  color: #999;
  display: block;
  margin-top: 5rpx;
}

.item-arrow {
  color: #ccc;
}

.icon-arrow-right {
  font-size: 32rpx;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
