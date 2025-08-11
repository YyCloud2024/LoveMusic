import { createApp } from 'vue';
import Toast from './Toast.vue';

/**
 * Toast服务
 */
class ToastService {
  constructor() {
    this.toastInstances = [];
  }

  /**
   * 创建Toast实例
   * @param {Object} options - 配置选项
   * @param {string} options.type - 提示类型
   * @param {string} options.message - 提示消息
   * @param {number} options.duration - 显示时长
   * @param {boolean} options.showIcon - 是否显示图标
   * @returns {Object} - Toast实例
   */
  createToast(options) {
    // 创建一个div作为挂载点
    const container = document.createElement('div');
    document.body.appendChild(container);

    // 创建应用实例
    const app = createApp(Toast, {
      ...options,
      onClose: () => {
        this.removeToast(container, app);
      }
    });

    // 挂载组件
    const instance = app.mount(container);

    // 存储实例
    this.toastInstances.push({
      container,
      app,
      instance
    });

    return instance;
  }

  /**
   * 移除Toast实例
   * @param {HTMLElement} container - 挂载点
   * @param {Object} app - 应用实例
   */
  removeToast(container, app) {
    // 卸载应用
    app.unmount(container);

    // 从DOM中移除
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }

    // 从实例列表中移除
    this.toastInstances = this.toastInstances.filter(item => item.container !== container);
  }

  /**
   * 显示成功提示
   * @param {string} message - 提示消息
   * @param {number} duration - 显示时长
   * @param {boolean} showIcon - 是否显示图标
   */
  success(message, duration = 2000, showIcon = true) {
    return this.createToast({
      type: 'success',
      message,
      duration,
      showIcon
    });
  }

  /**
   * 显示警告提示
   * @param {string} message - 提示消息
   * @param {number} duration - 显示时长
   * @param {boolean} showIcon - 是否显示图标
   */
  warning(message, duration = 2000, showIcon = true) {
    return this.createToast({
      type: 'warning',
      message,
      duration,
      showIcon
    });
  }

  /**
   * 显示错误提示
   * @param {string} message - 提示消息
   * @param {number} duration - 显示时长
   * @param {boolean} showIcon - 是否显示图标
   */
  error(message, duration = 2000, showIcon = true) {
    return this.createToast({
      type: 'error',
      message,
      duration,
      showIcon
    });
  }

  /**
   * 显示调试提示
   * @param {string} message - 提示消息
   * @param {number} duration - 显示时长
   * @param {boolean} showIcon - 是否显示图标
   */
  debug(message, duration = 3000, showIcon = true) {
    return this.createToast({
      type: 'debug',
      message,
      duration,
      showIcon
    });
  }

  /**
   * 关闭所有Toast
   */
  closeAll() {
    this.toastInstances.forEach(({ container, app }) => {
      this.removeToast(container, app);
    });
  }
}

// 导出单例
export default new ToastService();