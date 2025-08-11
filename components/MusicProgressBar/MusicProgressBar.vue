<template>
  <view class="progress-container">
    <text class="time-current">{{ currentTimeFormat }}</text>
    <!-- 添加id用于选择器查询 -->
    <view id="progressBar" class="progress-bar" @touchstart="onTouchStart" @touchmove="onTouchMove" @touchend="onTouchEnd">
      <view class="progress-track"></view>
      <view class="progress-played" :style="{ width: progressPercent + '%' }"></view>
      <view class="progress-thumb" :style="{ left: progressPercent + '%' }"></view>
    </view>
    <text class="time-total">{{ durationFormat }}</text>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue';

// 定义props和emits（保持不变）
const props = defineProps({
  currentTime: { type: Number, default: 0 },
  duration: { type: Number, default: 0 },
  isDragging: { type: Boolean, default: false }
});

const emit = defineEmits(['update:currentTime', 'update:isDragging']);

// 计算属性（保持不变）
const progressPercent = computed(() => {
  return props.duration > 0 ? (props.currentTime / props.duration) * 100 : 0;
});

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const currentTimeFormat = computed(() => formatTime(props.currentTime));
const durationFormat = computed(() => formatTime(props.duration));

// 拖动相关变量
let startX = 0;
let startProgress = 0;
let barWidth = 0; // 进度条宽度缓存

/**
 * 触摸开始时获取进度条宽度
 */
const onTouchStart = (e) => {
  startX = e.touches[0].clientX;
  startProgress = props.currentTime;
  emit('update:isDragging', true);

  // 使用uni-app的选择器查询获取宽度（跨平台兼容）
  const query = uni.createSelectorQuery().in(this);
  query.select('#progressBar').boundingClientRect(data => {
    if (data) {
      barWidth = data.width; // 缓存宽度
    }
  }).exec();
};

/**
 * 处理触摸移动事件（使用缓存的宽度）
 */
const onTouchMove = (e) => {
  if (!props.isDragging || barWidth === 0) return;

  // 直接使用缓存的宽度，避免重复查询
  const moveX = e.touches[0].clientX - startX;
  const progressChange = (moveX / barWidth) * props.duration;
  let newProgress = startProgress + progressChange;

  newProgress = Math.max(0, Math.min(newProgress, props.duration));
  emit('update:currentTime', newProgress);
};

/**
 * 处理触摸结束事件
 */
const onTouchEnd = () => {
  emit('update:isDragging', false);
  barWidth = 0; // 重置宽度缓存
};
</script>
<style scoped lang="scss">
.progress-container {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 20rpx 0;
}

.time-current,
.time-total {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  width: 80rpx;
  text-align: center;
}

.progress-bar {
  flex: 1;
  height: 12rpx; /* 增加进度条高度 */
  position: relative;
  margin: 0 20rpx;
  cursor: pointer;
}

.progress-track {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.3);
  border-radius: 6rpx; /* 增加圆角 */
}

.progress-played {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  background: linear-gradient(90deg, #007aff, #5856d6);
  border-radius: 6rpx; /* 增加圆角 */
  transition: width 0.2s ease;
}

.progress-thumb {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 28rpx; /* 增加滑块大小 */
  height: 28rpx;
  background-color: #ffffff;
  border-radius: 50%;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.3);
  transition: left 0.2s ease, transform 0.2s ease;
}

.progress-thumb:active {
  transform: translate(-50%, -50%) scale(1.2); /* 点击时放大效果 */
}
</style>