<template>
  <view class="loading-mask" v-if="visible">
    <view class="loading-container">
      <view class="loading-spinner">
        <text class="iconfont icon-loading-03"></text>
      </view>
      <view class="loading-text">{{ text || '加载中...' }}</view>
    </view>
  </view>
</template>

<script setup>

defineProps({
  /**
   * 是否显示loading
   */
  visible: {
    type: Boolean,
    default: false
  },
  /**
   * loading提示文本
   */
  text: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['close']);

/**
 * 关闭loading
 */
const close = () => {
  emit('close');
};
</script>

<style lang="scss" scoped>
.loading-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  transition: opacity 0.3s;
}

.loading-container {
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 12rpx;
  padding: 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  animation: fadeIn 0.3s;
}

.loading-spinner {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #4096ff, #73c0fc);
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20rpx;
  animation: spin 1.5s linear infinite;
}

.icon-loading {
  font-size: 60rpx;
  color: white;
}

.loading-text {
  color: #333;
  font-size: 28rpx;
  letter-spacing: 1rpx;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>