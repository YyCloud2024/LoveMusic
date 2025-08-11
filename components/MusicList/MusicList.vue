<template>
  <scroll-view class="result-list" scroll-y>
    <view v-for="(item, index) in musicList" :key="index" class="result-item cursor-pointer"
      @click="handlePlay(item)">
      <view class="music-info">
        <text class="music-name">{{ item.name }}</text>
        <text class="artist-name">{{ item.artist }}</text>
      </view>
      <text class="iconfont icon-icon_play_filled play-button cursor-pointer" style="font-size: 24px; color: #007AFF;"
        @click.stop="handlePlay(item)"></text>
    </view>

    <view v-if="searchQuery && musicList.length === 0" class="no-result">
      <text class="no-result-text">暂无搜索结果</text>
    </view>
  </scroll-view>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// 定义props
const props = defineProps({
  /**
   * 音乐列表数据
   * @type {Array<{id: number, name: string, artist: string}>}
   */
  musicList: {
    type: Array,
    required: true
  },
  /**
   * 搜索关键词
   * @type {string}
   */
  searchQuery: {
    type: String,
    default: ''
  }
});

// 定义emits
const emit = defineEmits(['play']);

/**
 * 处理播放音乐事件
 * @param {Object} music - 音乐对象
 */
const handlePlay = (music) => {
  emit('play', music);
};
</script>

<style scoped lang="scss">
.result-list {
  flex: 1;
  background-color: #ffffff;
  overflow: auto;
  margin-bottom: 50px;
}

.result-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  border-bottom: 2px solid #f8f9fa;
  transition: background-color 0.2s;
}

.result-item:hover {
  background-color: #f8f9fa;
}

.music-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.music-name {
  font-size: 36rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 8rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.artist-name {
  font-size: 28rpx;
  color: #666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.play-button {
  width: 24px;
  height: 24px;
  margin-left: 32rpx;
  flex-shrink: 0;
}

.no-result {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 120rpx 32rpx;
}

.no-result-text {
  font-size: 32rpx;
  color: #999;
}

.cursor-pointer {
  cursor: pointer;
}
</style>