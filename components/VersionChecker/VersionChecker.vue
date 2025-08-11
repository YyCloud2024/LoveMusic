<template>
  <!-- 自定义进度条弹窗 -->
  <view class="progress-modal" v-if="showProgress">
    <view class="progress-content">
      <text class="progress-title">正在更新</text>
      <view class="progress-bar">
        <view class="progress-track"></view>
        <view class="progress-fill" :style="{ width: downloadProgress + '%' }"></view>
      </view>
      <text class="progress-text">{{ downloadProgress }}%</text>
    </view>
  </view>
</template>

<script setup>
// 导入所需的API和组件
import { ref, nextTick} from 'vue';
import { get_version } from '@/static/utils/api';
// 移除自定义Toast导入，使用uni.showToast

// 定义props
const props = defineProps({
  currentVersion: {
    type: String,
    required: true
  }
});

// 定义emits
const emit = defineEmits(['update-completed', 'update-failed']);

// 进度条相关状态
const showProgress = ref(false);
const downloadProgress = ref(0);
let progressInterval = null;
let actualProgress = 0;

/**
 * 更新进度条显示
 */
const updateProgressDisplay = (newProgress) => {
  // 限制进度不超过100
  newProgress = Math.min(newProgress, 100);
  actualProgress = newProgress;
  
  // 使用nextTick确保UI更新
  nextTick(() => {
    downloadProgress.value = actualProgress;
    console.log('进度条更新为:', actualProgress);
  });
};

/**
 * 检查版本更新
 */
const checkVersionUpdate = () => {
  console.log('开始检查版本更新');
  
  get_version().then(res => {
    console.log('版本请求结果:', res);
    if (res.code != 0) {
      // 使用uni.showToast替代自定义Toast
      uni.showToast({
        title: '获取版本失败',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    // 判断列表是否为空
    if (res.data.length === 0) {
      uni.showToast({
        title: '没有可用的更新',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    const latestVersion = res.data[0].version;
    const downloadUrl = res.data[0].download_url;
    
    console.log('最新版本:', latestVersion);
    console.log('下载地址:', downloadUrl);
    
    if (props.currentVersion === latestVersion) {
      uni.showToast({
        title: '当前已是最新版本',
        icon: 'success',
        duration: 2000
      });
    } else {
      uni.showModal({
        title: '发现新版本',
        content: `当前版本: ${props.currentVersion}\n最新版本: ${latestVersion}\n\n是否立即更新?`,
        success: (modalRes) => {
          if (modalRes.confirm) {
            startUpdate(downloadUrl);
          }
        }
      });
    }
  }).catch(err => {
    console.log('版本请求异常:', err);
    uni.showToast({
      title: '网络请求失败',
      icon: 'none',
      duration: 2000
    });
  })
};

/**
 * 开始更新
 */
const startUpdate = (downloadUrl) => {
  // 重置进度状态
  showProgress.value = true;
  actualProgress = 0;
  downloadProgress.value = 0;
  
  // 设置模拟进度更新
  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (actualProgress < 95) {
      // 模拟进度缓慢增加
      updateProgressDisplay(actualProgress + 1);
    }
  }, 300);
  
  // 下载更新文件
  uni.downloadFile({
    url: downloadUrl,
    success: (downloadRes) => {
      clearInterval(progressInterval);
      
      if (downloadRes.statusCode === 200) {
        // 确保进度显示为100%
        updateProgressDisplay(100);
        
        // 延迟关闭进度条，让用户看到完成状态
        setTimeout(() => {
          showProgress.value = false;
          
          uni.showLoading({
            title: '下载完成，准备安装...',
            mask: true
          });
          
          uni.openDocument({
            filePath: downloadRes.tempFilePath,
            success: () => {
              console.log('打开文件成功');
              emit('update-completed');
            },
            fail: (err) => {
              console.error('打开文件失败:', err);
              uni.showToast({
                title: '安装更新失败',
                icon: 'none',
                duration: 2000
              });
              emit('update-failed', err);
            },
            complete: () => {
              uni.hideLoading();
            }
          });
        }, 500);
      } else {
        console.error('下载失败，状态码:', downloadRes.statusCode);
        updateProgressDisplay(0);
        showProgress.value = false;
        uni.showToast({
          title: '下载更新失败',
          icon: 'none',
          duration: 2000
        });
        emit('update-failed', { statusCode: downloadRes.statusCode });
      }
    },
    fail: (err) => {
      clearInterval(progressInterval);
      console.error('下载失败:', err);
      updateProgressDisplay(0);
      showProgress.value = false;
      uni.showToast({
        title: '下载更新失败',
        icon: 'none',
        duration: 2000
      });
      emit('update-failed', err);
    },
    onProgressUpdate: (res) => {
      console.log('真实下载进度:', res.progress);
      // 更新实际进度
      updateProgressDisplay(res.progress);
    }
  });
};

// 暴露方法给父组件使用
defineExpose({
  checkVersionUpdate
});
</script>

<style lang="scss" scoped>
// 进度条弹窗样式
.progress-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  animation: fadeIn 0.3s ease;
}

.progress-content {
  width: 70%;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
}

.progress-title {
  font-size: 36rpx;
  color: #333;
  margin-bottom: 30rpx;
  font-weight: bold;
}

.progress-bar {
  width: 100%;
  height: 16rpx;
  background-color: #f0f0f0;
  border-radius: 8rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  position: relative;
}

.progress-track {
  width: 100%;
  height: 100%;
  background-color: #f0f0f0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4096ff, #73c0fc);
  transition: width 0.3s ease-out;
  position: absolute;
  top: 0;
  left: 0;
}

.progress-text {
  font-size: 32rpx;
  color: #4096ff;
  font-weight: bold;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>