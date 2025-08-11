<template>
  <view class="play-mode-container cursor-pointer" @click="toggleMode">
    <text class="iconfont" :class="modeIcon"></text>
    <text class="mode-text">{{ modeText }}</text>
  </view>
</template>

<script>
// 将常量移到模块级别
const PLAY_MODES = {
  SEQUENCE: 'sequence', // 顺序播放
  LOOP: 'loop',         // 单曲循环
  RANDOM: 'random'      // 随机播放
};

export default {
  // 可以在这里定义组件选项
}
</script>

<script setup>
import { ref, computed, watch } from 'vue';

// 定义props
const props = defineProps({
  /**
   * 当前播放模式
   * @type {string} 可选值: sequence, loop, random
   */
  currentMode: {
    type: String,
    default: 'sequence'  // 直接使用字符串值
  },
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
  }
});

// 定义emits
const emit = defineEmits(['change', 'next-index']);

// 当前模式状态
const mode = ref(props.currentMode);

/**
 * 切换播放模式
 */
const toggleMode = () => {
  switch (mode.value) {
    case 'sequence':
      mode.value = 'loop';
      break;
    case 'loop':
      mode.value = 'random';
      break;
    case 'random':
      mode.value = 'sequence';
      break;
    default:
      mode.value = 'sequence';
  }
  emit('change', mode.value);
};

/**
 * 获取下一首音乐的索引
 * @returns {number} 下一首音乐的索引
 */
const getNextIndex = () => {
  // 如果列表为空或只有一首歌，返回当前索引（单曲循环）
  if (props.listLength <= 1) {
    return props.currentIndex;
  }

  switch (mode.value) {
    case 'sequence':
      // 顺序播放：如果是最后一首，则回到第一首
      return props.currentIndex >= props.listLength - 1 ? 0 : props.currentIndex + 1;
    case 'loop':
      // 单曲循环：始终返回当前索引
      return props.currentIndex;
    case 'random':
      // 随机播放：生成一个不同于当前索引的随机数
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * props.listLength);
      } while (randomIndex === props.currentIndex);
      return randomIndex;
    default:
      return props.currentIndex + 1;
  }
};

/**
 * 根据当前模式获取对应的图标类名
 */
const modeIcon = computed(() => {
  switch (mode.value) {
    case 'sequence':
      return 'icon-shunxubofang';
    case 'loop':
      return 'icon-danquxunhuan';
    case 'random':
      return 'icon-suijibofang';
    default:
      return 'icon-shunxubofang';
  }
});

/**
 * 根据当前模式获取对应的文本
 */
const modeText = computed(() => {
  switch (mode.value) {
    case 'sequence':
      return '顺序播放';
    case 'loop':
      return '单曲循环';
    case 'random':
      return '随机播放';
    default:
      return '顺序播放';
  }
});

// 监听props变化，更新内部状态
watch(() => props.currentMode, (newMode) => {
  mode.value = newMode;
});

// 暴露方法给父组件使用
defineExpose({
  getNextIndex
});
</script>

<style scoped lang="scss">
.play-mode-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
  border-radius: 10rpx;
  transition: background-color 0.2s;
}

.play-mode-container:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.iconfont {
  font-size: 36rpx;
  color: #ffffff;
  margin-bottom: 10rpx;
}

.mode-text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.cursor-pointer {
  cursor: pointer;
}
</style>