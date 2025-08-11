<template>
  <view 
    v-if="showToast" 
    class="toast-container" 
    :class="[toastType, animationClass]" 
    :style="toastStyle" 
    @animationend="handleAnimationEnd"
  >
    <text class="toast-icon" v-if="showIcon">{{ iconType() }}</text>
    <text class="toast-message">{{ message }}</text>
  </view>
</template>

<script setup>
import {ref, computed, onMounted, onUnmounted } from 'vue';

// 定义props
const props = defineProps({
  type: {
    type: String,
    default: 'success'
  },
  message: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 2000
  },
  showIcon: {
    type: Boolean,
    default: true
  }
});

// 定义emits
const emit = defineEmits(['close']);

// 全局管理toast实例数量
const toastCount = ref(0);

// 状态管理
const showToast = ref(false);
const animationClass = ref('');
const instanceId = ref(Date.now()); // 唯一标识每个实例
const topOffset = ref(0);
let timer = null;
let animationTimer = null;

/**
 * 根据类型获取对应的iconfont图标
 * @returns {string}
 */
const iconType = () => {
  switch (props.type) {
    case 'success':
      return '\u2714'; // 对勾
    case 'warning':
      return '\u26A0'; // 警告符号
    case 'error':
      return '\u2718'; // 叉号
    case 'debug':
      return '\u24D8'; // 信息符号
    default:
      return '\u2714';
  }
};

/**
 * 计算toast类型，用于应用不同样式
 */
const toastType = computed(() => {
  return props.type;
});

/**
 * 计算toast的样式，包括top偏移量
 */
const toastStyle = computed(() => {
  return {
    top: `${40 + topOffset.value}rpx`,
    // 确保在退场动画期间，toast不会捕获点击事件
    pointerEvents: animationClass.value === 'toast-leave' ? 'none' : 'auto'
  };
});

/**
 * 显示Toast并触发入场动画
 */
const show = () => {
  // 增加实例计数
  toastCount.value++;
  // 设置当前实例的偏移量
  topOffset.value = (toastCount.value - 1) * 100; // 每个toast间隔100rpx
  
  showToast.value = true;
  // 触发重绘后添加入场动画类
  animationTimer = setTimeout(() => {
    animationClass.value = 'toast-enter';
  }, 10);
  
  // 设置自动关闭定时器
  timer = setTimeout(() => {
    hide();
  }, props.duration);
};

/**
 * 隐藏Toast并触发退场动画
 */
const hide = () => {
  animationClass.value = 'toast-leave';
  // 立即设置pointerEvents为none，防止点击
  // 这里提前设置是为了确保在动画开始时就禁用交互
  toastStyle.value.pointerEvents = 'none';
};

/**
 * 动画结束处理
 */
const handleAnimationEnd = () => {
  if (animationClass.value === 'toast-leave') {
    showToast.value = false;
    // 减少实例计数
    toastCount.value--;
    emit('close');
  }
};

// 组件挂载时显示
onMounted(() => {
  show();
});

// 组件卸载时清除定时器
onUnmounted(() => {
  if (timer) clearTimeout(timer);
  if (animationTimer) clearTimeout(animationTimer);
  timer = null;
  animationTimer = null;
});
</script>

<style scoped lang="scss">
.toast-container {
  position: fixed;
  left: 0;
  width: 100%;
  padding: 24rpx 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  box-sizing: border-box;
  opacity: 0;
  transform: translateY(-20rpx);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  // 基础样式
  color: #ffffff;
  font-size: 28rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
  text-align: center;
  border-radius: 8rpx;
}

// 入场动画
.toast-container.toast-enter {
  opacity: 1;
  transform: translateY(0);
}

// 退场动画
.toast-container.toast-leave {
  opacity: 0;
  transform: translateY(-20rpx);
  // 确保退场动画期间不会捕获点击事件
  pointer-events: none;
}

// 不同类型的样式
.toast-container.success {
  background-color: rgba(0, 128, 0, 0.9); // 绿色
}

.toast-container.warning {
  background-color: rgba(255, 165, 0, 0.9); // 黄色
}

.toast-container.error {
  background-color: rgba(255, 0, 0, 0.9); // 红色
}

.toast-container.debug {
  background-color: rgba(0, 0, 255, 0.9); // 蓝色
}

.toast-icon {
  margin-right: 16rpx;
  font-size: 32rpx;
  font-family: "iconfont";
}

.toast-message {
  max-width: 90%;
  word-break: break-all;
  line-height: 1.5;
}
</style>