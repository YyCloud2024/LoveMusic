<template>
  <view class="search-section">
    <view class="search-container">
      <text class="iconfont icon-iconsearch search-icon" style="font-size: 20px; color: #999;"></text>
      <input v-model="searchQuery" placeholder="搜索音乐" class="search-input" />
      <text v-if="searchQuery" class="iconfont icon-clear clear-icon cursor-pointer" style="font-size: 20px; color: #999;"
        @click="clearSearch"></text>
    </view>
    <button class="search-button" @click="handleSearch">确定</button>
  </view>
</template>

<script setup>
import {  ref, watch } from 'vue';

// 定义props
const props = defineProps({
  /**
   * 初始搜索关键词
   * @type {string}
   */
  initialQuery: {
    type: String,
    default: ''
  }
});

// 定义emits
const emit = defineEmits(['search', 'clear']);

// 搜索关键词ref
const searchQuery = ref(props.initialQuery);

/**
 * 处理搜索事件
 */
const handleSearch = () => {
  if (searchQuery.value.trim() !== '') {
    emit('search', searchQuery.value);
  } else {
    // 可以添加提示或直接清空搜索结果
    emit('clear');
  }
};

/**
 * 清除搜索框内容
 */
const clearSearch = () => {
  searchQuery.value = '';
  emit('clear');
};

// 监听初始值变化
watch(
  () => props.initialQuery,
  (newVal) => {
    searchQuery.value = newVal;
  }
);
</script>

<style scoped lang="scss">
.search-section {
  padding: 32rpx;
  background-color: #ffffff;
  border-bottom: 2px solid #f0f0f0;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 20rpx;
  width: 100%;
  box-sizing: border-box;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 44rpx;
  padding: 0 32rpx;
  height: 88rpx;
  flex: 1;
  min-width: 0;
}

.search-icon {
  width: 20px;
  height: 20px;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  height: 100%;
  font-size: 32rpx;
  color: #333;
  background-color: transparent;
  border: none;
  outline: none;
  min-width: 0;
}

.clear-icon {
  width: 20px;
  height: 20px;
  margin-left: 24rpx;
  flex-shrink: 0;
}

.search-button {
  background: linear-gradient(135deg, #007AFF, #5856D6);
  color: white;
  border: none;
  border-radius: 44rpx;
  height: 88rpx;
  font-size: 32rpx;
  font-weight: 500;
  padding: 0 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 10rpx rgba(0, 122, 255, 0.3);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.search-button:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 5rpx rgba(0, 122, 255, 0.2);
}

.cursor-pointer {
  cursor: pointer;
}

/* 响应式调整 */
@media screen and (max-width: 320px) {
  .search-button {
    padding: 0 24rpx;
    font-size: 28rpx;
  }
}
</style>