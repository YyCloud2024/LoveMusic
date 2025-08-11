<template>
  <view class="download-container">
    <text 
      class="iconfont icon-icon_download control-button cursor-pointer" 
      style="font-size: 24px; color: #ffffff;"
      @click="handleDownload"
    ></text>
  </view>

  <!-- 自定义模态框 -->
  <view 
    class="custom-modal-mask" 
    v-if="showModal" 
    @click="closePopup"
    :class="{ 'modal-enter': showModal, 'modal-leave': !showModal }"
  ></view>
  <view 
    class="custom-modal" 
    v-if="showModal" 
    :class="{ 'modal-enter': showModal, 'modal-leave': !showModal }"
  >
    <view class="modal-header">
      <text class="modal-title">下载完成</text>
    </view>
    <view class="modal-content">
      <text class="path-text">{{ downloadPath }}</text>
    </view>
    <view class="modal-footer">
      <button class="cancel-btn" @click="closePopup">关闭</button>
      <button class="open-btn" @click="openFileManager">打开文件位置</button>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

// 定义props
const props = defineProps({
  /**
   * 当前音乐信息
   * @type {{id: number, name: string, artist: string, cover: string, url: string} | null}
   */
  currentMusic: {
    type: Object,
    default: null
  }
});

// 控制模态框显示/隐藏
const showModal = ref(false);
// 下载路径
const downloadPath = ref('');

/**
 * 获取当前平台信息
 */
const getPlatform = () => {
  try {
    const systemInfo = uni.getSystemInfoSync();
    return systemInfo.platform;
  } catch (error) {
    console.error('获取平台信息失败:', error);
    return 'unknown';
  }
};

/**
 * 显示提示信息
 * @param {string} message - 提示消息
 * @param {string} type - 提示类型：success, warning, error
 * @param {number} duration - 显示时长
 */
const showToast = (message, type = 'success', duration = 2000) => {
  try {
    // 优先使用UniApp内置的toast
    uni.showToast({
      title: message,
      icon: type === 'success' ? 'success' : type === 'error' ? 'error' : 'none',
      duration: duration,
      mask: true
    });
  } catch (error) {
    console.error('显示提示失败:', error);
    // 如果UniApp API不可用，降级使用console
    console.log(`${type.toUpperCase()}: ${message}`);
  }
};

/**
 * 处理下载按钮点击事件
 */
const handleDownload = () => {
  console.log("下载资源: ", props.currentMusic);
  
  if (!props.currentMusic.url) {
    showToast('没有可下载的音频资源', 'warning');
    return;
  }

  try {
    const platform = getPlatform();
    console.log('当前平台:', platform);
    console.log('开始下载:', props.currentMusic.name);
    showToast(`开始下载: ${props.currentMusic.name}`);

    // 根据不同平台实现下载逻辑
    if (platform === 'h5') {
      // H5平台: 创建a标签下载
      downloadForH5(props.currentMusic);
    } else if (platform === 'android' || platform === 'ios') {
      // 移动App平台: 使用UniApp的下载API
      downloadForApp(props.currentMusic);
    } else {
      // 其他平台(如小程序): 提示无法下载
      showToast('当前平台暂不支持下载功能', 'warning');
    }
  } catch (error) {
    console.error('下载过程异常:', error);
    showToast('下载过程异常，请重试', 'error');
  }
};

/**
 * H5平台下载实现
 * @param {Object} music - 音乐信息
 */
const downloadForH5 = (music) => {
  try {
    const link = document.createElement('a');
    link.href = music.url;
    // 设置下载文件名
    link.download = `${music.name} - ${music.artist}.m4a`;
    // 触发点击事件
    document.body.appendChild(link);
    link.click();
    // 移除a标签
    document.body.removeChild(link);
    showToast('下载已开始，请在浏览器中确认');
  } catch (error) {
    console.error('H5下载失败:', error);
    showToast('H5下载失败，请尝试其他浏览器', 'error');
  }
};

/**
 * App平台下载实现
 * @param {Object} music - 音乐信息
 */
// 修改App平台下载实现，使用自定义路径重命名保存文件
const downloadForApp = (music) => {
  uni.showLoading({
    title: '正在下载'
  });
  
  // 构建自定义保存路径：file:///storage/emulated/0/爱音乐/歌曲名-歌手名.m4a
  const fileName = `${music.name} - ${music.artist}.m4a`;
  let filePath = '';
  
  const platform = getPlatform();
  if (platform === 'android') {
    // 安卓平台自定义路径
    filePath = `file://storage/emulated/0/爱音乐/${fileName}`;
  } else if (platform === 'ios') {
    // iOS平台使用应用沙盒路径，前面不加file://
    filePath = `_doc/爱音乐/${fileName}`;
  }

  // 使用plus.downloader实现自定义路径下载
  let dtask = plus.downloader.createDownload(music.url, {
    filename: filePath // 自定义文件保存路径和名称
  }, (d, status) => {
    uni.hideLoading();
    if (status === 200) {
      // 下载成功
      downloadPath.value = d.filename;
      openPopup();
      console.log('文件保存路径:', d.filename);
      
      // 显示保存成功提示
      uni.showToast({
        icon: 'none',
        mask: true,
        title: `已保存到文件夹：/爱音乐/${fileName}`,
        duration: 3000
      });
    } else {
      // 下载失败
      console.error('下载失败，状态码:', status);
      plus.downloader.clear(); // 清除下载任务
      showToast('下载失败，请稍后重试', 'error');
    }
  });

  // 开始下载任务
  dtask.start();
};
/**
 * 打开模态框
 */
const openPopup = () => {
  showModal.value = true;
};

/**
 * 关闭模态框
 */
const closePopup = () => {
  showModal.value = false;
};

/**
 * 打开文件管理器到下载位置
 */
const openFileManager = () => {
  try {
    const platform = getPlatform();
    if (platform === 'android') {
      // 安卓平台可以使用原生插件打开文件管理器
      // 这里假设使用了一个名为'FileManager'的原生插件
      // 如果没有原生插件，可以提示用户手动查找路径
      uni.showModal({
        title: '提示',
        content: `文件已保存至:\n${downloadPath.value}\n\n请在文件管理器中手动查找此路径。`,
        showCancel: false
      });
    } else if (platform === 'ios') {
      // iOS平台可以使用openDocument打开文件
      uni.openDocument({
        filePath: downloadPath.value,
        showMenu: true
      });
    } else {
      // 其他平台
      uni.showModal({
        title: '提示',
        content: `文件已保存至:\n${downloadPath.value}`,
        showCancel: false
      });
    }
    // 关闭模态框
    closePopup();
  } catch (error) {
    console.error('打开文件管理器失败:', error);
    showToast('无法打开文件管理器，请手动查找', 'warning');
  }
};
</script>

<style scoped lang="scss">
.download-container {
  display: flex;
  align-items: center;
}

.control-button {
  width: 24px;
  height: 24px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 30rpx;
}

/* 自定义模态框样式 */
.custom-modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.custom-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  z-index: 1000;
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.9);
  transition: opacity 0.3s ease, transform 0.3s ease;
}

/* 模态框动画 */
.modal-enter.custom-modal-mask {
  opacity: 1;
}

.modal-enter.custom-modal {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.modal-leave.custom-modal-mask {
  opacity: 0;
}

.modal-leave.custom-modal {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.9);
}

.modal-header {
  text-align: center;
  margin-bottom: 20rpx;
}

.modal-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
}

.modal-content {
  max-height: 400rpx;
  overflow: auto;
  margin-bottom: 30rpx;
  padding: 0 10rpx;
}

.path-text {
  font-size: 28rpx;
  color: #666666;
  word-break: break-all;
}

.modal-footer {
  display: flex;
  justify-content: space-between;
}

.cancel-btn {
  flex: 1;
  margin-right: 15rpx;
  background-color: #f5f5f5;
  color: #666666;
  border-radius: 8rpx;
}

.open-btn {
  flex: 1;
  margin-left: 15rpx;
  background-color: #007aff;
  color: #ffffff;
  border-radius: 8rpx;
}
</style>