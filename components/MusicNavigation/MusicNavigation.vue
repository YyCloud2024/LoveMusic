<template>
  <view class="music-navigation">
    <text
      class="iconfont icon-step-backward"
      :style="{ fontSize: size, color: canPrev ? '#ffffff' : '#888888', marginRight: '40rpx' }"
      :class="{ 'cursor-pointer': canPrev || isListEmpty }"
      @click="handlePrev"
    ></text>
    <slot name="play-button"></slot>
    <text
      class="iconfont icon-step-forward"
      :style="{ fontSize: size, color: canNext ? '#ffffff' : '#888888', marginLeft: '40rpx' }"
      :class="{ 'cursor-pointer': canNext || isListEmpty }"
      @click="handleNext"
    ></text>
  </view>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue';
// 引入自定义Toast服务
import Toast from '@/components/Toast/index.js';

// 定义props
const props = defineProps({
  /**
   * 当前音乐在列表中的索引
   * @type {number}
   */
  currentIndex: {
    type: Number,
    required: true
  },
  /**
   * 音乐列表的长度
   * @type {number}
   */
  listLength: {
    type: Number,
    required: true
  },
  /**
   * 图标大小
   * @type {string}
   */
  size: {
    type: String,
    default: '28px'
  },
  /**
   * 列表为空时的提示消息
   * @type {string}
   */
  emptyListMessage: {
    type: String,
    default: '音乐数据已清空，无法继续播放'
  }
});

// 定义emits
const emit = defineEmits(['prev', 'next']);

/**
 * 列表是否为空
 * @returns {boolean}
 */
const isListEmpty = computed(() => {
  return props.listLength === 0;
});

/**
 * 是否可以播放上一首
 * @returns {boolean}
 */
const canPrev = () => {
  return !isListEmpty.value && props.currentIndex > 0;
};

/**
 * 是否可以播放下一首
 * @returns {boolean}
 */
const canNext = () => {
  return !isListEmpty.value && props.currentIndex < props.listLength - 1;
};

/**
 * 处理上一首按钮点击
 */
const handlePrev = () => {
  if (isListEmpty.value) {
    // 使用自定义Toast显示提示信息
    Toast.warning(props.emptyListMessage);
    return;
  }
  
  if (canPrev()) {
    emit('prev');
  }
};

/**
 * 处理下一首按钮点击
 */
const handleNext = () => {
  if (isListEmpty.value) {
    // 使用自定义Toast显示提示信息
    Toast.warning(props.emptyListMessage);
    return;
  }
  
  if (canNext()) {
    emit('next');
  }
};
</script>

<style scoped lang="scss">
.music-navigation {
  display: flex;
  justify-content: center;
  align-items: center;
}

.cursor-pointer {
  cursor: pointer;
}
</style>