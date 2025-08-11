<template>
  <RemoveTheDefaultNavigationBarHeight></RemoveTheDefaultNavigationBarHeight>

  <view class="music-app">
    <!-- 引入搜索组件 -->
    <SearchBar :initialQuery="searchQuery" @search="handleSearch" @clear="clearSearch" />

    <!-- 引入搜索结果列表组件 -->
    <MusicList :musicList="filteredResults" :searchQuery="searchQuery" @play="playMusic" />

    <!-- 引入播放控制区域组件 -->
    <MusicPlayer
      v-model:showPlayer="showPlayer"
      v-model:isPlaying="isPlaying"
      :currentMusic="currentMusic"
      :currentIndex="currentIndex"
      :listLength="filteredResults.length"
      :playMode="playMode"
      v-model:currentTime="currentTime"
      v-model:duration="duration"
      v-model:isDragging="isDragging"
      @togglePlay="togglePlay"
      @prev="playPrev"
      @next="playNext"
      @change-mode="handleModeChange"
      @get-next-index="handleGetNextIndex"
      @update:currentTime="handleSeek"
    />

    <!-- 引入Loading组件 -->
    <Loading :visible="isLoading" :text="loadingText" @close="closeLoading" />
  </view>
  <MyTabbar></MyTabbar>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
import { onLoad } from '@dcloudio/uni-app'
// 引入搜索音乐API
import { search_music, load_music } from '@/static/utils/api'
// 引入新组件
import SearchBar from '@/components/SearchBar/SearchBar.vue';
import MusicList from '@/components/MusicList/MusicList.vue';
import MusicPlayer from '@/components/MusicPlayer/MusicPlayer.vue';
import Loading from '@/components/Loading/Loading.vue';
import RemoveTheDefaultNavigationBarHeight from '@/components/RemoveTheDefaultNavigationBarHeight/RemoveTheDefaultNavigationBarHeight.vue';
import MyTabbar from '@/components/MyTabbar/MyTabbar.vue';

// 创建音频上下文
const audioContext = uni.createInnerAudioContext();
audioContext.autoplay = false;

audioContext.onCanplay(() => {
  // 设置音乐总时长
  duration.value = audioContext.duration;
});

audioContext.onTimeUpdate(() => {
  // 如果不是正在拖动进度条，则更新当前进度
  if (!isDragging.value) {
    currentTime.value = audioContext.currentTime;
  }
});

// 定义Loading组件相关状态
const isLoading = ref(false);
const loadingText = ref('');

// 播放模式状态
const playMode = ref('sequence'); // sequence: 顺序播放, loop: 单曲循环, random: 随机播放

// 进度相关状态
const currentTime = ref(0);
const duration = ref(0);
const isDragging = ref(false);

onLoad(() => {
  uni.hideTabBar()
})
const searchQuery = ref("");
const showPlayer = ref(false);
const isPlaying = ref(false);
const currentMusic = ref(null);
const currentIndex = ref(-1);
const musicData = ref([
  { id: 1, name: "夜曲", artist: "周杰伦" },
]);

/**
 * 关闭Loading组件
 */
const closeLoading = () => {
  isLoading.value = false;
  loadingText.value = '';
};

const filteredResults = computed(() => {
  if (!searchQuery.value) return [];
  return musicData.value.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      item.artist.toLowerCase().includes(searchQuery.value.toLowerCase()),
  );
});

/**
 * 处理搜索事件
 * @param {string} query - 搜索关键词
 */
const handleSearch = (query) => {
  console.log("搜索关键词:", query);
  // 显示loading
  isLoading.value = true;
  loadingText.value = '搜索中...';
  // 搜索音乐
  search_music(query).then(res => {
    console.log(res)
    if(res.code != 0) {
      // 搜索失败(在 message 中有具体的错误提示)
      uni.showToast({
        title: res.message,
        icon: 'none'
      })
      // 关闭loading
      closeLoading()
      return
    }
    // 搜索成功
    musicData.value = res.data.map(item => {
      // 陈柏宇 - 你瞒我瞒
      let name = item.name
      let artist = item.artist
      if(item.name.includes('-')) {
        name = item.name.split('-')[1].trim()
        artist = item.name.split('-')[0].trim()
      }
      return {
        id: Math.random().toString(36).substring(2),
        name: name,
        artist: artist,
        music_id: item.music_id,
      }
    })

    searchQuery.value = query;
    // 关闭loading
    closeLoading()
  }).catch(err => {
    console.log(err)
    // 关闭loading
    closeLoading()
  })
};

/**
 * 清除搜索内容
 */
const clearSearch = () => {
  searchQuery.value = "";
};

/**
 * 处理进度条拖动事件，跳转播放位置
 * @param {number} time - 要跳转到的时间（秒）
 */
const handleSeek = (time) => {
  audioContext.seek(time);
  currentTime.value = time;
};

// 播放音乐函数修改
const playMusic = (music) => {
  console.log("播放音乐:", music);
  // 显示loading
  isLoading.value = true;
  loadingText.value = '加载中...';
  // 加载音乐
  load_music(music.music_id).then(res => {
    console.log(res)
    if(res.code != 0) {
      // 搜索失败
      uni.showToast({
        title: res.message,
        icon: 'none'
      })
      // 关闭loading
      closeLoading()
      return
    }
    // 关闭loading
    closeLoading()
    // 更新当前音乐信息
    currentMusic.value = {
      ...music,
      cover: res.data.music_cover,
      url: res.data.music_url
    };
    
    // 更新当前索引
    currentIndex.value = filteredResults.value.findIndex(item => item.id === music.id);
    
    // 设置音频源并播放
    audioContext.src = res.data.music_url;
    audioContext.play();
    
    // 重置进度
    currentTime.value = 0;
    duration.value = 0;
    
    // 显示播放区域并设置播放状态
    showPlayer.value = true;
    isPlaying.value = true;
  }).catch(err => {
    console.log(err)
    // 关闭loading
    closeLoading()
  })
};

// 播放上一首
const playPrev = () => {
  if (currentIndex.value > 0) {
    const prevMusic = filteredResults.value[currentIndex.value - 1];
    playMusic(prevMusic);
  } else if (filteredResults.value.length > 0) {
    // 如果是第一首，播放最后一首
    const lastMusic = filteredResults.value[filteredResults.value.length - 1];
    playMusic(lastMusic);
  }
};

// 播放下一首(旧版，将被handleGetNextIndex替代)
const playNext = () => {
  if (currentIndex.value < filteredResults.value.length - 1) {
    const nextMusic = filteredResults.value[currentIndex.value + 1];
    playMusic(nextMusic);
  } else if (filteredResults.value.length > 0) {
    // 如果是最后一首，播放第一首
    const firstMusic = filteredResults.value[0];
    playMusic(firstMusic);
  }
};

/**
 * 处理获取下一首索引事件
 * @param {number} nextIndex - 下一首音乐的索引
 */
const handleGetNextIndex = (nextIndex) => {
  if (filteredResults.value.length > 0 && nextIndex >= 0 && nextIndex < filteredResults.value.length) {
    const nextMusic = filteredResults.value[nextIndex];
    playMusic(nextMusic);
  }
};

/**
 * 处理播放模式变化
 * @param {string} newMode - 新的播放模式
 */
const handleModeChange = (newMode) => {
  playMode.value = newMode;
  console.log('播放模式已切换为:', newMode);
};

// 切换播放/暂停状态
const togglePlay = () => {
  if (isPlaying.value) {
    audioContext.pause();
  } else {
    audioContext.play();
  }
  isPlaying.value = !isPlaying.value;
};

// 监听音频播放结束事件
const onEnded = () => {
  isPlaying.value = false;
  // 根据当前播放模式决定下一首
  if (playMode.value === 'loop') {
    // 单曲循环，重新播放当前歌曲
    audioContext.seek(0);
    audioContext.play();
    isPlaying.value = true;
  } else {
    // 调用MusicPlayer组件的获取下一首索引方法
    // 这里会触发MusicPlayer的handleNext方法，进而调用我们的handleGetNextIndex
    if (showPlayer.value) {
      // 模拟点击下一首按钮
      const event = new Event('click');
      document.querySelector('.icon-step-forward')?.dispatchEvent(event);
    }
  }
};

audioContext.onEnded(onEnded);

onUnmounted(() => {
  // 组件卸载时停止播放并销毁音频上下文
  audioContext.stop();
  audioContext.destroy();
});

onMounted(() => {
  // 初始化逻辑
});
</script>

<style scoped lang="scss">
page {
  height: 100%;
}

.music-app {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
}
</style>

