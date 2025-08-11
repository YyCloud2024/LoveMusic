<template>
  <!-- 全屏模式 -->
  <view v-if="showPlayer && !miniMode" class="player-overlay" @click="switchToMiniMode">
    <view class="player-container" @click.stop>
      <view class="record-container">
        <view class="record" :class="{ rotating: isPlaying }">
          <image
            :src="'/static/images/cp.png'"
            class="record-image" />
          <view class="record-center"></view>
        </view>
      </view>

      <view class="current-music-info">
        <text class="current-music-name">{{ currentMusic?.name }}</text>
        <text class="current-artist-name">{{ currentMusic?.artist }}</text>
      </view>

      <!-- 音乐进度条 -->
      <view class="progress-container">
        <MusicProgressBar
          :currentTime="currentTime"
          :duration="duration"
          :isDragging="isDragging"
          @update:currentTime="handleProgressChange"
          @update:isDragging="handleIsDraggingChange"
        />
      </view>

      <view class="player-controls">
        <!-- 使用MusicNavigation组件 -->
        <MusicNavigation
          :currentIndex="currentIndex"
          :listLength="listLength"
          @prev="handlePrev"
          @next="handleNext"
        >
          <template #play-button>
            <text :class="isPlaying ? 'iconfont icon-icon_pause_filled' : 'iconfont icon-icon_play_filled'"
              style="font-size: 20px; color: #ffffff;"
              class="control-button cursor-pointer" @click="togglePlay"></text>
          </template>
        </MusicNavigation>
        
        <!-- 添加下载组件 -->
        <MusicDownloader :currentMusic="currentMusic" />
      </view>

      <!-- 播放模式控制 -->
      <view class="play-mode-control">
        <PlayMode
          :currentMode="playMode"
          :currentIndex="currentIndex"
          :listLength="listLength"
          @change="handleModeChange"
          ref="playModeComponent"
        />
      </view>
    </view>
  </view>

  <!-- 迷你模式 -->
  <view v-if="showPlayer && miniMode" class="mini-player" @click="switchToFullMode">
    <view class="mini-record" :class="{ rotating: isPlaying }">
      <image
        :src="currentMusic?.cover || 'https://readdy.ai/api/search-image?query=Vintage%20vinyl%20record%20with%20black%20surface%20and%20center%20label%2C%20classic%20music%20disc%20design%2C%20isolated%20on%20white%20background%2C%20centered%20composition%2C%20high%20detail%20photography%2C%20subject%20fills%2080%20percent%20of%20frame%2C%20realistic%20texture%20and%20reflections%2C%20professional%20product%20shot&width=200&height=200&seq=record001&orientation=squarish'"
        class="mini-record-image" />
      <view class="mini-record-center"></view>
    </view>
    <view class="mini-music-info">
      <text class="mini-music-name">{{ currentMusic?.name }}</text>
      <text class="mini-artist-name">{{ currentMusic?.artist }}</text>
    </view>
    <text :class="isPlaying ? 'iconfont icon-icon_pause_filled' : 'iconfont icon-icon_play_filled'"
      style="font-size: 24px; color: #ffffff; margin-right: 20rpx;"
      class="mini-control-button cursor-pointer" @click.stop="togglePlay"></text>
  </view>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
// 引入MusicNavigation组件
import MusicNavigation from '@/components/MusicNavigation/MusicNavigation.vue';
// 引入PlayMode组件
import PlayMode from '@/components/PlayMode/PlayMode.vue';
// 引入MusicProgressBar组件
import MusicProgressBar from '@/components/MusicProgressBar/MusicProgressBar.vue';
// 引入MusicDownloader组件
import MusicDownloader from '@/components/MusicDownloader/MusicDownloader.vue';

// 定义props
const props = defineProps({
  /**
   * 是否显示播放器
   * @type {boolean}
   */
  showPlayer: {
    type: Boolean,
    default: false
  },
  /**
   * 当前播放的音乐
   * @type {{id: number, name: string, artist: string, cover: string, url: string} | null}
   */
  currentMusic: {
    type: Object,
    default: null
  },
  /**
   * 是否正在播放
   * @type {boolean}
   */
  isPlaying: {
    type: Boolean,
    default: false
  },
  /**
   * 当前音乐在列表中的索引
   * @type {number}
   */
  currentIndex: {
    type: Number,
    default: -1
  },
  /**
   * 音乐列表的长度
   * @type {number}
   */
  listLength: {
    type: Number,
    default: 0
  },
  /**
   * 当前播放模式
   * @type {string} 可选值: sequence, loop, random
   */
  playMode: {
    type: String,
    default: 'sequence'
  },
  /**
   * 当前播放进度（秒）
   * @type {number}
   */
  currentTime: {
    type: Number,
    default: 0
  },
  /**
   * 音乐总时长（秒）
   * @type {number}
   */
  duration: {
    type: Number,
    default: 0
  },
  /**
   * 是否正在拖动进度条
   * @type {boolean}
   */
  isDragging: {
    type: Boolean,
    default: false
  }
});

// 定义emits
const emit = defineEmits([
  'update:showPlayer', 'update:isPlaying', 'togglePlay', 'prev', 'next', 
  'change-mode', 'get-next-index', 'update:currentTime', 'update:duration',
  'update:isDragging' // 添加这个事件声明
]);

// 迷你模式状态
const miniMode = ref(false);
// 播放模式组件引用
const playModeComponent = ref(null);

/**
 * 切换到迷你模式
 */
const switchToMiniMode = () => {
  miniMode.value = true;
};

/**
 * 切换到全屏模式
 */
const switchToFullMode = () => {
  miniMode.value = false;
};

/**
 * 隐藏播放器（完全关闭）
 */
const hidePlayer = () => {
  emit('update:showPlayer', false);
  miniMode.value = false;
};

/**
 * 切换播放/暂停状态
 */
const togglePlay = () => {
  emit('togglePlay');
};

/**
 * 处理上一首按钮点击
 */
const handlePrev = () => {
  emit('prev');
};

/**
 * 处理下一首按钮点击
 */
const handleNext = () => {
  if (playModeComponent.value) {
    const nextIndex = playModeComponent.value.getNextIndex();
    emit('get-next-index', nextIndex);
  } else {
    emit('next');
  }
};

/**
 * 处理播放模式变化
 * @param {string} newMode - 新的播放模式
 */
const handleModeChange = (newMode) => {
  emit('change-mode', newMode);
};

/**
 * 处理进度变化
 * @param {number} newTime - 新的播放时间
 */
const handleProgressChange = (newTime) => {
  emit('update:currentTime', newTime);
};

/**
 * 处理拖动状态变化
 * @param {boolean} newIsDragging - 新的拖动状态
 */
const handleIsDraggingChange = (newIsDragging) => {
  emit('update:isDragging', newIsDragging);
};
</script>

<style scoped lang="scss">
.player-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(0, 122, 255, 0.9),
    rgba(88, 86, 214, 0.9)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: slideUp 0.3s ease-out;
}

// 添加进度条容器样式
.progress-container {
  width: 100%; /* 增加宽度从80%到90% */
  margin-bottom: 60rpx;
}

.player-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 80rpx 60rpx;
}

.record-container {
  margin-bottom: 80rpx;
}

.record {
  position: relative;
  width: 400rpx;
  height: 400rpx;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.3);
}

.record.rotating {
  animation: rotate 3s linear infinite;
}

.record-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.record-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80rpx;
  height: 80rpx;
  background-color: #333;
  border-radius: 50%;
  box-shadow: inset 0 0 20rpx rgba(255, 255, 255, 0.2);
}

.current-music-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 80rpx;
}

.current-music-name {
  font-size: 44rpx;
  color: #ffffff;
  font-weight: 600;
  margin-bottom: 16rpx;
  text-align: center;
}

.current-artist-name {
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
}

.player-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 60rpx;
}

.control-button {
  width: 32px;
  height: 32px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-mode-control {
  margin-top: 40rpx;
}

.cursor-pointer {
  cursor: pointer;
}

/* 迷你模式样式 */
.mini-player {
  position: fixed;
  bottom: 80rpx;
  right: 40rpx;
  display: flex;
  align-items: center;
  background: linear-gradient(
    135deg,
    rgba(0, 122, 255, 0.9),
    rgba(88, 86, 214, 0.9)
  );
  border-radius: 100rpx;
  padding: 20rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.3);
  z-index: 999;
  animation: fadeIn 0.3s ease-out;
}

.mini-record {
  position: relative;
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 5rpx 15rpx rgba(0, 0, 0, 0.3);
  margin-right: 20rpx;
}

.mini-record.rotating {
  animation: rotate 3s linear infinite;
}

.mini-record-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mini-record-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 24rpx;
  height: 24rpx;
  background-color: #333;
  border-radius: 50%;
  box-shadow: inset 0 0 6rpx rgba(255, 255, 255, 0.2);
}

.mini-music-info {
  flex: 1;
  min-width: 0;
  margin-right: 20rpx;
}

.mini-music-name {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mini-artist-name {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mini-control-button {
  width: 24px;
  height: 24px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>