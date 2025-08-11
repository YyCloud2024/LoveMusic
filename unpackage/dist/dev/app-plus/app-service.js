if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const ON_SHOW = "onShow";
  const ON_LOAD = "onLoad";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  function resolveEasycom(component, easycom) {
    return typeof component === "string" ? easycom : component;
  }
  const createLifeCycleHook = (lifecycle, flag = 0) => (hook, target = vue.getCurrentInstance()) => {
    !vue.isInSSRComponentSetup && vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createLifeCycleHook(
    ON_SHOW,
    1 | 2
    /* HookFlags.PAGE */
  );
  const onLoad = /* @__PURE__ */ createLifeCycleHook(
    ON_LOAD,
    2
    /* HookFlags.PAGE */
  );
  const base_url = "http://192.168.197.30:8892";
  const timeout = 5e3;
  const request = (params) => {
    let url = params.url;
    let method = params.method || "get";
    let data = params.data || {};
    let header = {
      "Content-Type": "application/json;charset=UTF-8",
      ...params.header
    };
    if (method == "post") {
      header = {
        "Content-Type": "application/x-www-form-urlencoded"
        // 自定义，跟后台约定好传什么格式的
      };
    }
    return new Promise((resolve, reject) => {
      uni.request({
        url: base_url + url,
        method,
        header,
        data,
        timeout,
        success(response) {
          const res = response;
          if (res.statusCode == 200) {
            resolve(res.data);
          }
        },
        fail(err) {
          formatAppLog("log", "at static/utils/request.js:37", err);
          if (err.errMsg.indexOf("request:fail") !== -1) {
            uni.showToast({
              title: "网络异常",
              icon: "error",
              duration: 2e3
            });
          } else {
            uni.showToast({
              title: "未知异常",
              duration: 2e3
            });
          }
          reject(err);
        },
        complete() {
          uni.hideLoading();
          uni.hideToast();
        }
      });
    }).catch(() => {
    });
  };
  const search_music = (params) => {
    return request({
      url: `/api/music/www_2t58_com/search/`,
      method: "post",
      data: {
        "music_name": params
      }
    });
  };
  const load_music = (music_id) => {
    return request({
      url: `/api/music/www_2t58_com/music/data/`,
      method: "post",
      data: {
        "music_id": music_id
      }
    });
  };
  const get_version = () => {
    return request({
      url: `/api/version/get_all_versions/`,
      method: "get"
    });
  };
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$e = {
    __name: "SearchBar",
    props: {
      /**
       * 初始搜索关键词
       * @type {string}
       */
      initialQuery: {
        type: String,
        default: ""
      }
    },
    emits: ["search", "clear"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const searchQuery = vue.ref(props.initialQuery);
      const handleSearch = () => {
        if (searchQuery.value.trim() !== "") {
          emit("search", searchQuery.value);
        } else {
          emit("clear");
        }
      };
      const clearSearch = () => {
        searchQuery.value = "";
        emit("clear");
      };
      vue.watch(
        () => props.initialQuery,
        (newVal) => {
          searchQuery.value = newVal;
        }
      );
      const __returned__ = { props, emit, searchQuery, handleSearch, clearSearch, ref: vue.ref, watch: vue.watch };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "search-section" }, [
      vue.createElementVNode("view", { class: "search-container" }, [
        vue.createElementVNode("text", {
          class: "iconfont icon-iconsearch search-icon",
          style: { "font-size": "20px", "color": "#999" }
        }),
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchQuery = $event),
            placeholder: "搜索音乐",
            class: "search-input"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $setup.searchQuery]
        ]),
        $setup.searchQuery ? (vue.openBlock(), vue.createElementBlock("text", {
          key: 0,
          class: "iconfont icon-clear clear-icon cursor-pointer",
          style: { "font-size": "20px", "color": "#999" },
          onClick: $setup.clearSearch
        })) : vue.createCommentVNode("v-if", true)
      ]),
      vue.createElementVNode("button", {
        class: "search-button",
        onClick: $setup.handleSearch
      }, "确定")
    ]);
  }
  const SearchBar = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-6602f27d"], ["__file", "X:/BloodSpider/Web/女友音乐/components/SearchBar/SearchBar.vue"]]);
  const _sfc_main$d = {
    __name: "MusicList",
    props: {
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
        default: ""
      }
    },
    emits: ["play"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const handlePlay = (music) => {
        emit("play", music);
      };
      const __returned__ = { props, emit, handlePlay };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("scroll-view", {
      class: "result-list",
      "scroll-y": ""
    }, [
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($props.musicList, (item, index) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            key: index,
            class: "result-item cursor-pointer",
            onClick: ($event) => $setup.handlePlay(item)
          }, [
            vue.createElementVNode("view", { class: "music-info" }, [
              vue.createElementVNode(
                "text",
                { class: "music-name" },
                vue.toDisplayString(item.name),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                { class: "artist-name" },
                vue.toDisplayString(item.artist),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("text", {
              class: "iconfont icon-icon_play_filled play-button cursor-pointer",
              style: { "font-size": "24px", "color": "#007AFF" },
              onClick: vue.withModifiers(($event) => $setup.handlePlay(item), ["stop"])
            }, null, 8, ["onClick"])
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      )),
      $props.searchQuery && $props.musicList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "no-result"
      }, [
        vue.createElementVNode("text", { class: "no-result-text" }, "暂无搜索结果")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const MusicList = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-638e46e7"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MusicList/MusicList.vue"]]);
  const _sfc_main$c = {
    __name: "Toast",
    props: {
      type: {
        type: String,
        default: "success"
      },
      message: {
        type: String,
        required: true
      },
      duration: {
        type: Number,
        default: 2e3
      },
      showIcon: {
        type: Boolean,
        default: true
      }
    },
    emits: ["close"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const toastCount = vue.ref(0);
      const showToast = vue.ref(false);
      const animationClass = vue.ref("");
      const instanceId = vue.ref(Date.now());
      const topOffset = vue.ref(0);
      let timer = null;
      let animationTimer = null;
      const iconType = () => {
        switch (props.type) {
          case "success":
            return "✔";
          case "warning":
            return "⚠";
          case "error":
            return "✘";
          case "debug":
            return "ⓘ";
          default:
            return "✔";
        }
      };
      const toastType = vue.computed(() => {
        return props.type;
      });
      const toastStyle = vue.computed(() => {
        return {
          top: `${40 + topOffset.value}rpx`,
          // 确保在退场动画期间，toast不会捕获点击事件
          pointerEvents: animationClass.value === "toast-leave" ? "none" : "auto"
        };
      });
      const show = () => {
        toastCount.value++;
        topOffset.value = (toastCount.value - 1) * 100;
        showToast.value = true;
        animationTimer = setTimeout(() => {
          animationClass.value = "toast-enter";
        }, 10);
        timer = setTimeout(() => {
          hide();
        }, props.duration);
      };
      const hide = () => {
        animationClass.value = "toast-leave";
        toastStyle.value.pointerEvents = "none";
      };
      const handleAnimationEnd = () => {
        if (animationClass.value === "toast-leave") {
          showToast.value = false;
          toastCount.value--;
          emit("close");
        }
      };
      vue.onMounted(() => {
        show();
      });
      vue.onUnmounted(() => {
        if (timer)
          clearTimeout(timer);
        if (animationTimer)
          clearTimeout(animationTimer);
        timer = null;
        animationTimer = null;
      });
      const __returned__ = { props, emit, toastCount, showToast, animationClass, instanceId, topOffset, get timer() {
        return timer;
      }, set timer(v) {
        timer = v;
      }, get animationTimer() {
        return animationTimer;
      }, set animationTimer(v) {
        animationTimer = v;
      }, iconType, toastType, toastStyle, show, hide, handleAnimationEnd, ref: vue.ref, computed: vue.computed, onMounted: vue.onMounted, onUnmounted: vue.onUnmounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.showToast ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: vue.normalizeClass(["toast-container", [$setup.toastType, $setup.animationClass]]),
        style: vue.normalizeStyle($setup.toastStyle),
        onAnimationend: $setup.handleAnimationEnd
      },
      [
        $props.showIcon ? (vue.openBlock(), vue.createElementBlock(
          "text",
          {
            key: 0,
            class: "toast-icon"
          },
          vue.toDisplayString($setup.iconType()),
          1
          /* TEXT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode(
          "text",
          { class: "toast-message" },
          vue.toDisplayString($props.message),
          1
          /* TEXT */
        )
      ],
      38
      /* CLASS, STYLE, NEED_HYDRATION */
    )) : vue.createCommentVNode("v-if", true);
  }
  const Toast$1 = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-d95c87f0"], ["__file", "X:/BloodSpider/Web/女友音乐/components/Toast/Toast.vue"]]);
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
      const container = document.createElement("div");
      document.body.appendChild(container);
      const app = vue.createApp(Toast$1, {
        ...options,
        onClose: () => {
          this.removeToast(container, app);
        }
      });
      const instance = app.mount(container);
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
      app.unmount(container);
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
      this.toastInstances = this.toastInstances.filter((item) => item.container !== container);
    }
    /**
     * 显示成功提示
     * @param {string} message - 提示消息
     * @param {number} duration - 显示时长
     * @param {boolean} showIcon - 是否显示图标
     */
    success(message, duration = 2e3, showIcon = true) {
      return this.createToast({
        type: "success",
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
    warning(message, duration = 2e3, showIcon = true) {
      return this.createToast({
        type: "warning",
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
    error(message, duration = 2e3, showIcon = true) {
      return this.createToast({
        type: "error",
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
    debug(message, duration = 3e3, showIcon = true) {
      return this.createToast({
        type: "debug",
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
  const Toast = new ToastService();
  const _sfc_main$b = {
    __name: "MusicNavigation",
    props: {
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
        default: "28px"
      },
      /**
       * 列表为空时的提示消息
       * @type {string}
       */
      emptyListMessage: {
        type: String,
        default: "音乐数据已清空，无法继续播放"
      }
    },
    emits: ["prev", "next"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const isListEmpty = vue.computed(() => {
        return props.listLength === 0;
      });
      const canPrev = () => {
        return !isListEmpty.value && props.currentIndex > 0;
      };
      const canNext = () => {
        return !isListEmpty.value && props.currentIndex < props.listLength - 1;
      };
      const handlePrev = () => {
        if (isListEmpty.value) {
          Toast.warning(props.emptyListMessage);
          return;
        }
        if (canPrev()) {
          emit("prev");
        }
      };
      const handleNext = () => {
        if (isListEmpty.value) {
          Toast.warning(props.emptyListMessage);
          return;
        }
        if (canNext()) {
          emit("next");
        }
      };
      const __returned__ = { props, emit, isListEmpty, canPrev, canNext, handlePrev, handleNext, computed: vue.computed, get Toast() {
        return Toast;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "music-navigation" }, [
      vue.createElementVNode(
        "text",
        {
          class: vue.normalizeClass(["iconfont icon-step-backward", { "cursor-pointer": $setup.canPrev || $setup.isListEmpty }]),
          style: vue.normalizeStyle({ fontSize: $props.size, color: $setup.canPrev ? "#ffffff" : "#888888", marginRight: "40rpx" }),
          onClick: $setup.handlePrev
        },
        null,
        6
        /* CLASS, STYLE */
      ),
      vue.renderSlot(_ctx.$slots, "play-button", {}, void 0, true),
      vue.createElementVNode(
        "text",
        {
          class: vue.normalizeClass(["iconfont icon-step-forward", { "cursor-pointer": $setup.canNext || $setup.isListEmpty }]),
          style: vue.normalizeStyle({ fontSize: $props.size, color: $setup.canNext ? "#ffffff" : "#888888", marginLeft: "40rpx" }),
          onClick: $setup.handleNext
        },
        null,
        6
        /* CLASS, STYLE */
      )
    ]);
  }
  const MusicNavigation = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__scopeId", "data-v-80b651d7"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MusicNavigation/MusicNavigation.vue"]]);
  const PLAY_MODES = {
    SEQUENCE: "sequence",
    // 顺序播放
    LOOP: "loop",
    // 单曲循环
    RANDOM: "random"
    // 随机播放
  };
  const __default__ = {
    // 可以在这里定义组件选项
  };
  const _sfc_main$a = /* @__PURE__ */ Object.assign(__default__, {
    __name: "PlayMode",
    props: {
      /**
       * 当前播放模式
       * @type {string} 可选值: sequence, loop, random
       */
      currentMode: {
        type: String,
        default: "sequence"
        // 直接使用字符串值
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
    },
    emits: ["change", "next-index"],
    setup(__props, { expose: __expose, emit: __emit }) {
      const props = __props;
      const emit = __emit;
      const mode = vue.ref(props.currentMode);
      const toggleMode = () => {
        switch (mode.value) {
          case "sequence":
            mode.value = "loop";
            break;
          case "loop":
            mode.value = "random";
            break;
          case "random":
            mode.value = "sequence";
            break;
          default:
            mode.value = "sequence";
        }
        emit("change", mode.value);
      };
      const getNextIndex = () => {
        if (props.listLength <= 1) {
          return props.currentIndex;
        }
        switch (mode.value) {
          case "sequence":
            return props.currentIndex >= props.listLength - 1 ? 0 : props.currentIndex + 1;
          case "loop":
            return props.currentIndex;
          case "random":
            let randomIndex;
            do {
              randomIndex = Math.floor(Math.random() * props.listLength);
            } while (randomIndex === props.currentIndex);
            return randomIndex;
          default:
            return props.currentIndex + 1;
        }
      };
      const modeIcon = vue.computed(() => {
        switch (mode.value) {
          case "sequence":
            return "icon-shunxubofang";
          case "loop":
            return "icon-danquxunhuan";
          case "random":
            return "icon-suijibofang";
          default:
            return "icon-shunxubofang";
        }
      });
      const modeText = vue.computed(() => {
        switch (mode.value) {
          case "sequence":
            return "顺序播放";
          case "loop":
            return "单曲循环";
          case "random":
            return "随机播放";
          default:
            return "顺序播放";
        }
      });
      vue.watch(() => props.currentMode, (newMode) => {
        mode.value = newMode;
      });
      __expose({
        getNextIndex
      });
      const __returned__ = { PLAY_MODES, props, emit, mode, toggleMode, getNextIndex, modeIcon, modeText, ref: vue.ref, computed: vue.computed, watch: vue.watch };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", {
      class: "play-mode-container cursor-pointer",
      onClick: $setup.toggleMode
    }, [
      vue.createElementVNode(
        "text",
        {
          class: vue.normalizeClass(["iconfont", $setup.modeIcon])
        },
        null,
        2
        /* CLASS */
      ),
      vue.createElementVNode(
        "text",
        { class: "mode-text" },
        vue.toDisplayString($setup.modeText),
        1
        /* TEXT */
      )
    ]);
  }
  const PlayMode = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-13f46bdf"], ["__file", "X:/BloodSpider/Web/女友音乐/components/PlayMode/PlayMode.vue"]]);
  const _sfc_main$9 = {
    __name: "MusicProgressBar",
    props: {
      currentTime: { type: Number, default: 0 },
      duration: { type: Number, default: 0 },
      isDragging: { type: Boolean, default: false }
    },
    emits: ["update:currentTime", "update:isDragging"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const progressPercent = vue.computed(() => {
        return props.duration > 0 ? props.currentTime / props.duration * 100 : 0;
      });
      const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
      };
      const currentTimeFormat = vue.computed(() => formatTime(props.currentTime));
      const durationFormat = vue.computed(() => formatTime(props.duration));
      let startX = 0;
      let startProgress = 0;
      let barWidth = 0;
      const onTouchStart = (e) => {
        startX = e.touches[0].clientX;
        startProgress = props.currentTime;
        emit("update:isDragging", true);
        const query = uni.createSelectorQuery().in(this);
        query.select("#progressBar").boundingClientRect((data) => {
          if (data) {
            barWidth = data.width;
          }
        }).exec();
      };
      const onTouchMove = (e) => {
        if (!props.isDragging || barWidth === 0)
          return;
        const moveX = e.touches[0].clientX - startX;
        const progressChange = moveX / barWidth * props.duration;
        let newProgress = startProgress + progressChange;
        newProgress = Math.max(0, Math.min(newProgress, props.duration));
        emit("update:currentTime", newProgress);
      };
      const onTouchEnd = () => {
        emit("update:isDragging", false);
        barWidth = 0;
      };
      const __returned__ = { props, emit, progressPercent, formatTime, currentTimeFormat, durationFormat, get startX() {
        return startX;
      }, set startX(v) {
        startX = v;
      }, get startProgress() {
        return startProgress;
      }, set startProgress(v) {
        startProgress = v;
      }, get barWidth() {
        return barWidth;
      }, set barWidth(v) {
        barWidth = v;
      }, onTouchStart, onTouchMove, onTouchEnd, ref: vue.ref, computed: vue.computed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "progress-container" }, [
      vue.createElementVNode(
        "text",
        { class: "time-current" },
        vue.toDisplayString($setup.currentTimeFormat),
        1
        /* TEXT */
      ),
      vue.createCommentVNode(" 添加id用于选择器查询 "),
      vue.createElementVNode(
        "view",
        {
          id: "progressBar",
          class: "progress-bar",
          onTouchstart: $setup.onTouchStart,
          onTouchmove: $setup.onTouchMove,
          onTouchend: $setup.onTouchEnd
        },
        [
          vue.createElementVNode("view", { class: "progress-track" }),
          vue.createElementVNode(
            "view",
            {
              class: "progress-played",
              style: vue.normalizeStyle({ width: $setup.progressPercent + "%" })
            },
            null,
            4
            /* STYLE */
          ),
          vue.createElementVNode(
            "view",
            {
              class: "progress-thumb",
              style: vue.normalizeStyle({ left: $setup.progressPercent + "%" })
            },
            null,
            4
            /* STYLE */
          )
        ],
        32
        /* NEED_HYDRATION */
      ),
      vue.createElementVNode(
        "text",
        { class: "time-total" },
        vue.toDisplayString($setup.durationFormat),
        1
        /* TEXT */
      )
    ]);
  }
  const MusicProgressBar = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-bb5b1ee0"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MusicProgressBar/MusicProgressBar.vue"]]);
  const _sfc_main$8 = {
    __name: "MusicDownloader",
    props: {
      /**
       * 当前音乐信息
       * @type {{id: number, name: string, artist: string, cover: string, url: string} | null}
       */
      currentMusic: {
        type: Object,
        default: null
      }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const showModal = vue.ref(false);
      const downloadPath = vue.ref("");
      const getPlatform = () => {
        try {
          const systemInfo = uni.getSystemInfoSync();
          return systemInfo.platform;
        } catch (error) {
          formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:63", "获取平台信息失败:", error);
          return "unknown";
        }
      };
      const showToast = (message, type = "success", duration = 2e3) => {
        try {
          uni.showToast({
            title: message,
            icon: type === "success" ? "success" : type === "error" ? "error" : "none",
            duration,
            mask: true
          });
        } catch (error) {
          formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:84", "显示提示失败:", error);
          formatAppLog("log", "at components/MusicDownloader/MusicDownloader.vue:86", `${type.toUpperCase()}: ${message}`);
        }
      };
      const handleDownload = () => {
        formatAppLog("log", "at components/MusicDownloader/MusicDownloader.vue:94", "下载资源: ", props.currentMusic);
        if (!props.currentMusic.url) {
          showToast("没有可下载的音频资源", "warning");
          return;
        }
        try {
          const platform = getPlatform();
          formatAppLog("log", "at components/MusicDownloader/MusicDownloader.vue:103", "当前平台:", platform);
          formatAppLog("log", "at components/MusicDownloader/MusicDownloader.vue:104", "开始下载:", props.currentMusic.name);
          showToast(`开始下载: ${props.currentMusic.name}`);
          if (platform === "h5") {
            downloadForH5(props.currentMusic);
          } else if (platform === "android" || platform === "ios") {
            downloadForApp(props.currentMusic);
          } else {
            showToast("当前平台暂不支持下载功能", "warning");
          }
        } catch (error) {
          formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:119", "下载过程异常:", error);
          showToast("下载过程异常，请重试", "error");
        }
      };
      const downloadForH5 = (music) => {
        try {
          const link = document.createElement("a");
          link.href = music.url;
          link.download = `${music.name} - ${music.artist}.m4a`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast("下载已开始，请在浏览器中确认");
        } catch (error) {
          formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:141", "H5下载失败:", error);
          showToast("H5下载失败，请尝试其他浏览器", "error");
        }
      };
      const downloadForApp = (music) => {
        uni.showLoading({
          title: "正在下载"
        });
        const fileName = `${music.name} - ${music.artist}.m4a`;
        let filePath = "";
        const platform = getPlatform();
        if (platform === "android") {
          filePath = `file://storage/emulated/0/爱音乐/${fileName}`;
        } else if (platform === "ios") {
          filePath = `_doc/爱音乐/${fileName}`;
        }
        let dtask = plus.downloader.createDownload(music.url, {
          filename: filePath
          // 自定义文件保存路径和名称
        }, (d, status) => {
          uni.hideLoading();
          if (status === 200) {
            downloadPath.value = d.filename;
            openPopup();
            formatAppLog("log", "at components/MusicDownloader/MusicDownloader.vue:178", "文件保存路径:", d.filename);
            uni.showToast({
              icon: "none",
              mask: true,
              title: `已保存到文件夹：/爱音乐/${fileName}`,
              duration: 3e3
            });
          } else {
            formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:189", "下载失败，状态码:", status);
            plus.downloader.clear();
            showToast("下载失败，请稍后重试", "error");
          }
        });
        dtask.start();
      };
      const openPopup = () => {
        showModal.value = true;
      };
      const closePopup = () => {
        showModal.value = false;
      };
      const openFileManager = () => {
        try {
          const platform = getPlatform();
          if (platform === "android") {
            uni.showModal({
              title: "提示",
              content: `文件已保存至:
${downloadPath.value}

请在文件管理器中手动查找此路径。`,
              showCancel: false
            });
          } else if (platform === "ios") {
            uni.openDocument({
              filePath: downloadPath.value,
              showMenu: true
            });
          } else {
            uni.showModal({
              title: "提示",
              content: `文件已保存至:
${downloadPath.value}`,
              showCancel: false
            });
          }
          closePopup();
        } catch (error) {
          formatAppLog("error", "at components/MusicDownloader/MusicDownloader.vue:244", "打开文件管理器失败:", error);
          showToast("无法打开文件管理器，请手动查找", "warning");
        }
      };
      const __returned__ = { props, showModal, downloadPath, getPlatform, showToast, handleDownload, downloadForH5, downloadForApp, openPopup, closePopup, openFileManager, ref: vue.ref };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode("view", { class: "download-container" }, [
          vue.createElementVNode("text", {
            class: "iconfont icon-icon_download control-button cursor-pointer",
            style: { "font-size": "24px", "color": "#ffffff" },
            onClick: $setup.handleDownload
          })
        ]),
        vue.createCommentVNode(" 自定义模态框 "),
        $setup.showModal ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: vue.normalizeClass(["custom-modal-mask", { "modal-enter": $setup.showModal, "modal-leave": !$setup.showModal }]),
            onClick: $setup.closePopup
          },
          null,
          2
          /* CLASS */
        )) : vue.createCommentVNode("v-if", true),
        $setup.showModal ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 1,
            class: vue.normalizeClass(["custom-modal", { "modal-enter": $setup.showModal, "modal-leave": !$setup.showModal }])
          },
          [
            vue.createElementVNode("view", { class: "modal-header" }, [
              vue.createElementVNode("text", { class: "modal-title" }, "下载完成")
            ]),
            vue.createElementVNode("view", { class: "modal-content" }, [
              vue.createElementVNode(
                "text",
                { class: "path-text" },
                vue.toDisplayString($setup.downloadPath),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("view", { class: "modal-footer" }, [
              vue.createElementVNode("button", {
                class: "cancel-btn",
                onClick: $setup.closePopup
              }, "关闭"),
              vue.createElementVNode("button", {
                class: "open-btn",
                onClick: $setup.openFileManager
              }, "打开文件位置")
            ])
          ],
          2
          /* CLASS */
        )) : vue.createCommentVNode("v-if", true)
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const MusicDownloader = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-8394bf58"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MusicDownloader/MusicDownloader.vue"]]);
  const _sfc_main$7 = {
    __name: "MusicPlayer",
    props: {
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
        default: "sequence"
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
    },
    emits: [
      "update:showPlayer",
      "update:isPlaying",
      "togglePlay",
      "prev",
      "next",
      "change-mode",
      "get-next-index",
      "update:currentTime",
      "update:duration",
      "update:isDragging"
      // 添加这个事件声明
    ],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const miniMode = vue.ref(false);
      const playModeComponent = vue.ref(null);
      const switchToMiniMode = () => {
        miniMode.value = true;
      };
      const switchToFullMode = () => {
        miniMode.value = false;
      };
      const hidePlayer = () => {
        emit("update:showPlayer", false);
        miniMode.value = false;
      };
      const togglePlay = () => {
        emit("togglePlay");
      };
      const handlePrev = () => {
        emit("prev");
      };
      const handleNext = () => {
        if (playModeComponent.value) {
          const nextIndex = playModeComponent.value.getNextIndex();
          emit("get-next-index", nextIndex);
        } else {
          emit("next");
        }
      };
      const handleModeChange = (newMode) => {
        emit("change-mode", newMode);
      };
      const handleProgressChange = (newTime) => {
        emit("update:currentTime", newTime);
      };
      const handleIsDraggingChange = (newIsDragging) => {
        emit("update:isDragging", newIsDragging);
      };
      const __returned__ = { props, emit, miniMode, playModeComponent, switchToMiniMode, switchToFullMode, hidePlayer, togglePlay, handlePrev, handleNext, handleModeChange, handleProgressChange, handleIsDraggingChange, ref: vue.ref, watch: vue.watch, onMounted: vue.onMounted, MusicNavigation, PlayMode, MusicProgressBar, MusicDownloader };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    var _a, _b, _c, _d, _e;
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 全屏模式 "),
        $props.showPlayer && !$setup.miniMode ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "player-overlay",
          onClick: $setup.switchToMiniMode
        }, [
          vue.createElementVNode("view", {
            class: "player-container",
            onClick: _cache[0] || (_cache[0] = vue.withModifiers(() => {
            }, ["stop"]))
          }, [
            vue.createElementVNode("view", { class: "record-container" }, [
              vue.createElementVNode(
                "view",
                {
                  class: vue.normalizeClass(["record", { rotating: $props.isPlaying }])
                },
                [
                  vue.createElementVNode("image", {
                    src: "/static/images/cp.png",
                    class: "record-image"
                  }, null, 8, ["src"]),
                  vue.createElementVNode("view", { class: "record-center" })
                ],
                2
                /* CLASS */
              )
            ]),
            vue.createElementVNode("view", { class: "current-music-info" }, [
              vue.createElementVNode(
                "text",
                { class: "current-music-name" },
                vue.toDisplayString((_a = $props.currentMusic) == null ? void 0 : _a.name),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                { class: "current-artist-name" },
                vue.toDisplayString((_b = $props.currentMusic) == null ? void 0 : _b.artist),
                1
                /* TEXT */
              )
            ]),
            vue.createCommentVNode(" 音乐进度条 "),
            vue.createElementVNode("view", { class: "progress-container" }, [
              vue.createVNode($setup["MusicProgressBar"], {
                currentTime: $props.currentTime,
                duration: $props.duration,
                isDragging: $props.isDragging,
                "onUpdate:currentTime": $setup.handleProgressChange,
                "onUpdate:isDragging": $setup.handleIsDraggingChange
              }, null, 8, ["currentTime", "duration", "isDragging"])
            ]),
            vue.createElementVNode("view", { class: "player-controls" }, [
              vue.createCommentVNode(" 使用MusicNavigation组件 "),
              vue.createVNode($setup["MusicNavigation"], {
                currentIndex: $props.currentIndex,
                listLength: $props.listLength,
                onPrev: $setup.handlePrev,
                onNext: $setup.handleNext
              }, {
                "play-button": vue.withCtx(() => [
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass([$props.isPlaying ? "iconfont icon-icon_pause_filled" : "iconfont icon-icon_play_filled", "control-button cursor-pointer"]),
                      style: { "font-size": "20px", "color": "#ffffff" },
                      onClick: $setup.togglePlay
                    },
                    null,
                    2
                    /* CLASS */
                  )
                ]),
                _: 1
                /* STABLE */
              }, 8, ["currentIndex", "listLength"]),
              vue.createCommentVNode(" 添加下载组件 "),
              vue.createVNode($setup["MusicDownloader"], { currentMusic: $props.currentMusic }, null, 8, ["currentMusic"])
            ]),
            vue.createCommentVNode(" 播放模式控制 "),
            vue.createElementVNode("view", { class: "play-mode-control" }, [
              vue.createVNode($setup["PlayMode"], {
                currentMode: $props.playMode,
                currentIndex: $props.currentIndex,
                listLength: $props.listLength,
                onChange: $setup.handleModeChange,
                ref: "playModeComponent"
              }, null, 8, ["currentMode", "currentIndex", "listLength"])
            ])
          ])
        ])) : vue.createCommentVNode("v-if", true),
        vue.createCommentVNode(" 迷你模式 "),
        $props.showPlayer && $setup.miniMode ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "mini-player",
          onClick: $setup.switchToFullMode
        }, [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["mini-record", { rotating: $props.isPlaying }])
            },
            [
              vue.createElementVNode("image", {
                src: ((_c = $props.currentMusic) == null ? void 0 : _c.cover) || "https://readdy.ai/api/search-image?query=Vintage%20vinyl%20record%20with%20black%20surface%20and%20center%20label%2C%20classic%20music%20disc%20design%2C%20isolated%20on%20white%20background%2C%20centered%20composition%2C%20high%20detail%20photography%2C%20subject%20fills%2080%20percent%20of%20frame%2C%20realistic%20texture%20and%20reflections%2C%20professional%20product%20shot&width=200&height=200&seq=record001&orientation=squarish",
                class: "mini-record-image"
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "mini-record-center" })
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("view", { class: "mini-music-info" }, [
            vue.createElementVNode(
              "text",
              { class: "mini-music-name" },
              vue.toDisplayString((_d = $props.currentMusic) == null ? void 0 : _d.name),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "mini-artist-name" },
              vue.toDisplayString((_e = $props.currentMusic) == null ? void 0 : _e.artist),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass([$props.isPlaying ? "iconfont icon-icon_pause_filled" : "iconfont icon-icon_play_filled", "mini-control-button cursor-pointer"]),
              style: { "font-size": "24px", "color": "#ffffff", "margin-right": "20rpx" },
              onClick: vue.withModifiers($setup.togglePlay, ["stop"])
            },
            null,
            2
            /* CLASS */
          )
        ])) : vue.createCommentVNode("v-if", true)
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const MusicPlayer = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-4804adba"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MusicPlayer/MusicPlayer.vue"]]);
  const _sfc_main$6 = {
    __name: "Loading",
    props: {
      /**
       * 是否显示loading
       */
      visible: {
        type: Boolean,
        default: false
      },
      /**
       * loading提示文本
       */
      text: {
        type: String,
        default: ""
      }
    },
    emits: ["close"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit = __emit;
      const close = () => {
        emit("close");
      };
      const __returned__ = { emit, close };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return $props.visible ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 0,
      class: "loading-mask"
    }, [
      vue.createElementVNode("view", { class: "loading-container" }, [
        vue.createElementVNode("view", { class: "loading-spinner" }, [
          vue.createElementVNode("text", { class: "iconfont icon-loading-03" })
        ]),
        vue.createElementVNode(
          "view",
          { class: "loading-text" },
          vue.toDisplayString($props.text || "加载中..."),
          1
          /* TEXT */
        )
      ])
    ])) : vue.createCommentVNode("v-if", true);
  }
  const Loading = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-fbde6292"], ["__file", "X:/BloodSpider/Web/女友音乐/components/Loading/Loading.vue"]]);
  const _sfc_main$5 = {
    __name: "RemoveTheDefaultNavigationBarHeight",
    setup(__props, { expose: __expose }) {
      __expose();
      const statusBarHeight = vue.ref(0);
      vue.onMounted(() => {
        statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || 0;
      });
      const __returned__ = { statusBarHeight, ref: vue.ref, onMounted: vue.onMounted };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createElementVNode(
        "view",
        {
          style: vue.normalizeStyle({ height: $setup.statusBarHeight + "px" })
        },
        null,
        4
        /* STYLE */
      ),
      vue.createElementVNode("view", { class: "nav-bar-content" }, [
        vue.createCommentVNode(" 你的导航栏内容 ")
      ])
    ]);
  }
  const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "X:/BloodSpider/Web/女友音乐/components/RemoveTheDefaultNavigationBarHeight/RemoveTheDefaultNavigationBarHeight.vue"]]);
  const _sfc_main$4 = {
    __name: "MyTabbar",
    setup(__props, { expose: __expose }) {
      __expose();
      const tabList = [
        { text: "首页", pagePath: "/pages/index/index", icon: "icon-icon-test" },
        { text: "我的", pagePath: "/pages/my/my", icon: "icon-wode3" }
      ];
      const activeIdx = vue.ref(0);
      function updateActive() {
        var _a;
        const path = ((_a = getCurrentPages().slice(-1)[0]) == null ? void 0 : _a.route) || "";
        const idx = tabList.findIndex((item) => path.endsWith(item.pagePath.replace(/^\//, "")));
        activeIdx.value = idx === -1 ? 0 : idx;
      }
      function switchTab(item, idx) {
        if (activeIdx.value !== idx) {
          uni.switchTab({ url: item.pagePath });
        }
      }
      vue.onMounted(updateActive);
      onShow(updateActive);
      const __returned__ = { tabList, activeIdx, updateActive, switchTab, ref: vue.ref, onMounted: vue.onMounted, get onShow() {
        return onShow;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "my-tabbar" }, [
      vue.createElementVNode("view", { class: "tabbar-content" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.tabList, (item, idx) => {
            return vue.createElementVNode("view", {
              key: item.pagePath,
              class: vue.normalizeClass(["tabbar-item", { active: idx === $setup.activeIdx }]),
              onClick: ($event) => $setup.switchTab(item, idx)
            }, [
              vue.createElementVNode("view", { class: "icon-wrapper" }, [
                vue.createElementVNode(
                  "text",
                  {
                    class: vue.normalizeClass(["iconfont", item.icon])
                  },
                  null,
                  2
                  /* CLASS */
                ),
                idx === $setup.activeIdx ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "active-indicator"
                })) : vue.createCommentVNode("v-if", true)
              ]),
              vue.createElementVNode(
                "text",
                { class: "tabbar-text" },
                vue.toDisplayString(item.text),
                1
                /* TEXT */
              )
            ], 10, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ])
    ]);
  }
  const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-a969e2c7"], ["__file", "X:/BloodSpider/Web/女友音乐/components/MyTabbar/MyTabbar.vue"]]);
  const _sfc_main$3 = {
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const audioContext = uni.createInnerAudioContext();
      audioContext.autoplay = false;
      audioContext.onCanplay(() => {
        duration.value = audioContext.duration;
      });
      audioContext.onTimeUpdate(() => {
        if (!isDragging.value) {
          currentTime.value = audioContext.currentTime;
        }
      });
      const isLoading = vue.ref(false);
      const loadingText = vue.ref("");
      const playMode = vue.ref("sequence");
      const currentTime = vue.ref(0);
      const duration = vue.ref(0);
      const isDragging = vue.ref(false);
      onLoad(() => {
        uni.hideTabBar();
      });
      const searchQuery = vue.ref("");
      const showPlayer = vue.ref(false);
      const isPlaying = vue.ref(false);
      const currentMusic = vue.ref(null);
      const currentIndex = vue.ref(-1);
      const musicData = vue.ref([
        { id: 1, name: "夜曲", artist: "周杰伦" }
      ]);
      const closeLoading = () => {
        isLoading.value = false;
        loadingText.value = "";
      };
      const filteredResults = vue.computed(() => {
        if (!searchQuery.value)
          return [];
        return musicData.value.filter(
          (item) => item.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || item.artist.toLowerCase().includes(searchQuery.value.toLowerCase())
        );
      });
      const handleSearch = (query) => {
        formatAppLog("log", "at pages/index/index.vue:111", "搜索关键词:", query);
        isLoading.value = true;
        loadingText.value = "搜索中...";
        search_music(query).then((res) => {
          formatAppLog("log", "at pages/index/index.vue:117", res);
          if (res.code != 0) {
            uni.showToast({
              title: res.message,
              icon: "none"
            });
            closeLoading();
            return;
          }
          musicData.value = res.data.map((item) => {
            let name = item.name;
            let artist = item.artist;
            if (item.name.includes("-")) {
              name = item.name.split("-")[1].trim();
              artist = item.name.split("-")[0].trim();
            }
            return {
              id: Math.random().toString(36).substring(2),
              name,
              artist,
              music_id: item.music_id
            };
          });
          searchQuery.value = query;
          closeLoading();
        }).catch((err) => {
          formatAppLog("log", "at pages/index/index.vue:149", err);
          closeLoading();
        });
      };
      const clearSearch = () => {
        searchQuery.value = "";
      };
      const handleSeek = (time) => {
        audioContext.seek(time);
        currentTime.value = time;
      };
      const playMusic = (music) => {
        formatAppLog("log", "at pages/index/index.vue:173", "播放音乐:", music);
        isLoading.value = true;
        loadingText.value = "加载中...";
        load_music(music.music_id).then((res) => {
          formatAppLog("log", "at pages/index/index.vue:179", res);
          if (res.code != 0) {
            uni.showToast({
              title: res.message,
              icon: "none"
            });
            closeLoading();
            return;
          }
          closeLoading();
          currentMusic.value = {
            ...music,
            cover: res.data.music_cover,
            url: res.data.music_url
          };
          currentIndex.value = filteredResults.value.findIndex((item) => item.id === music.id);
          audioContext.src = res.data.music_url;
          audioContext.play();
          currentTime.value = 0;
          duration.value = 0;
          showPlayer.value = true;
          isPlaying.value = true;
        }).catch((err) => {
          formatAppLog("log", "at pages/index/index.vue:214", err);
          closeLoading();
        });
      };
      const playPrev = () => {
        if (currentIndex.value > 0) {
          const prevMusic = filteredResults.value[currentIndex.value - 1];
          playMusic(prevMusic);
        } else if (filteredResults.value.length > 0) {
          const lastMusic = filteredResults.value[filteredResults.value.length - 1];
          playMusic(lastMusic);
        }
      };
      const playNext = () => {
        if (currentIndex.value < filteredResults.value.length - 1) {
          const nextMusic = filteredResults.value[currentIndex.value + 1];
          playMusic(nextMusic);
        } else if (filteredResults.value.length > 0) {
          const firstMusic = filteredResults.value[0];
          playMusic(firstMusic);
        }
      };
      const handleGetNextIndex = (nextIndex) => {
        if (filteredResults.value.length > 0 && nextIndex >= 0 && nextIndex < filteredResults.value.length) {
          const nextMusic = filteredResults.value[nextIndex];
          playMusic(nextMusic);
        }
      };
      const handleModeChange = (newMode) => {
        playMode.value = newMode;
        formatAppLog("log", "at pages/index/index.vue:261", "播放模式已切换为:", newMode);
      };
      const togglePlay = () => {
        if (isPlaying.value) {
          audioContext.pause();
        } else {
          audioContext.play();
        }
        isPlaying.value = !isPlaying.value;
      };
      const onEnded = () => {
        var _a;
        isPlaying.value = false;
        if (playMode.value === "loop") {
          audioContext.seek(0);
          audioContext.play();
          isPlaying.value = true;
        } else {
          if (showPlayer.value) {
            const event = new Event("click");
            (_a = document.querySelector(".icon-step-forward")) == null ? void 0 : _a.dispatchEvent(event);
          }
        }
      };
      audioContext.onEnded(onEnded);
      vue.onUnmounted(() => {
        audioContext.stop();
        audioContext.destroy();
      });
      vue.onMounted(() => {
      });
      const __returned__ = { audioContext, isLoading, loadingText, playMode, currentTime, duration, isDragging, searchQuery, showPlayer, isPlaying, currentMusic, currentIndex, musicData, closeLoading, filteredResults, handleSearch, clearSearch, handleSeek, playMusic, playPrev, playNext, handleGetNextIndex, handleModeChange, togglePlay, onEnded, ref: vue.ref, computed: vue.computed, onMounted: vue.onMounted, onUnmounted: vue.onUnmounted, watch: vue.watch, get onLoad() {
        return onLoad;
      }, get search_music() {
        return search_music;
      }, get load_music() {
        return load_music;
      }, SearchBar, MusicList, MusicPlayer, Loading, RemoveTheDefaultNavigationBarHeight: __easycom_0, MyTabbar: __easycom_1 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createVNode($setup["RemoveTheDefaultNavigationBarHeight"]),
        vue.createElementVNode("view", { class: "music-app" }, [
          vue.createCommentVNode(" 引入搜索组件 "),
          vue.createVNode($setup["SearchBar"], {
            initialQuery: $setup.searchQuery,
            onSearch: $setup.handleSearch,
            onClear: $setup.clearSearch
          }, null, 8, ["initialQuery"]),
          vue.createCommentVNode(" 引入搜索结果列表组件 "),
          vue.createVNode($setup["MusicList"], {
            musicList: $setup.filteredResults,
            searchQuery: $setup.searchQuery,
            onPlay: $setup.playMusic
          }, null, 8, ["musicList", "searchQuery"]),
          vue.createCommentVNode(" 引入播放控制区域组件 "),
          vue.createVNode($setup["MusicPlayer"], {
            showPlayer: $setup.showPlayer,
            "onUpdate:showPlayer": _cache[0] || (_cache[0] = ($event) => $setup.showPlayer = $event),
            isPlaying: $setup.isPlaying,
            "onUpdate:isPlaying": _cache[1] || (_cache[1] = ($event) => $setup.isPlaying = $event),
            currentMusic: $setup.currentMusic,
            currentIndex: $setup.currentIndex,
            listLength: $setup.filteredResults.length,
            playMode: $setup.playMode,
            currentTime: $setup.currentTime,
            "onUpdate:currentTime": [
              _cache[2] || (_cache[2] = ($event) => $setup.currentTime = $event),
              $setup.handleSeek
            ],
            duration: $setup.duration,
            "onUpdate:duration": _cache[3] || (_cache[3] = ($event) => $setup.duration = $event),
            isDragging: $setup.isDragging,
            "onUpdate:isDragging": _cache[4] || (_cache[4] = ($event) => $setup.isDragging = $event),
            onTogglePlay: $setup.togglePlay,
            onPrev: $setup.playPrev,
            onNext: $setup.playNext,
            onChangeMode: $setup.handleModeChange,
            onGetNextIndex: $setup.handleGetNextIndex
          }, null, 8, ["showPlayer", "isPlaying", "currentMusic", "currentIndex", "listLength", "playMode", "currentTime", "duration", "isDragging"]),
          vue.createCommentVNode(" 引入Loading组件 "),
          vue.createVNode($setup["Loading"], {
            visible: $setup.isLoading,
            text: $setup.loadingText,
            onClose: $setup.closeLoading
          }, null, 8, ["visible", "text"])
        ]),
        vue.createVNode($setup["MyTabbar"])
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-1cf27b2a"], ["__file", "X:/BloodSpider/Web/女友音乐/pages/index/index.vue"]]);
  const _sfc_main$2 = {
    __name: "VersionChecker",
    props: {
      currentVersion: {
        type: String,
        required: true
      }
    },
    emits: ["update-completed", "update-failed"],
    setup(__props, { expose: __expose, emit: __emit }) {
      const props = __props;
      const emit = __emit;
      const showProgress = vue.ref(false);
      const downloadProgress = vue.ref(0);
      let progressInterval = null;
      let actualProgress = 0;
      const updateProgressDisplay = (newProgress) => {
        newProgress = Math.min(newProgress, 100);
        actualProgress = newProgress;
        vue.nextTick(() => {
          downloadProgress.value = actualProgress;
          formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:49", "进度条更新为:", actualProgress);
        });
      };
      const checkVersionUpdate = () => {
        formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:57", "开始检查版本更新");
        get_version().then((res) => {
          formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:60", "版本请求结果:", res);
          if (res.code != 0) {
            uni.showToast({
              title: "获取版本失败",
              icon: "none",
              duration: 2e3
            });
            return;
          }
          if (res.data.length === 0) {
            uni.showToast({
              title: "没有可用的更新",
              icon: "none",
              duration: 2e3
            });
            return;
          }
          const latestVersion = res.data[0].version;
          const downloadUrl = res.data[0].download_url;
          formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:83", "最新版本:", latestVersion);
          formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:84", "下载地址:", downloadUrl);
          if (props.currentVersion === latestVersion) {
            uni.showToast({
              title: "当前已是最新版本",
              icon: "success",
              duration: 2e3
            });
          } else {
            uni.showModal({
              title: "发现新版本",
              content: `当前版本: ${props.currentVersion}
最新版本: ${latestVersion}

是否立即更新?`,
              success: (modalRes) => {
                if (modalRes.confirm) {
                  startUpdate(downloadUrl);
                }
              }
            });
          }
        }).catch((err) => {
          formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:104", "版本请求异常:", err);
          uni.showToast({
            title: "网络请求失败",
            icon: "none",
            duration: 2e3
          });
        });
      };
      const startUpdate = (downloadUrl) => {
        showProgress.value = true;
        actualProgress = 0;
        downloadProgress.value = 0;
        clearInterval(progressInterval);
        progressInterval = setInterval(() => {
          if (actualProgress < 95) {
            updateProgressDisplay(actualProgress + 1);
          }
        }, 300);
        uni.downloadFile({
          url: downloadUrl,
          success: (downloadRes) => {
            clearInterval(progressInterval);
            if (downloadRes.statusCode === 200) {
              updateProgressDisplay(100);
              setTimeout(() => {
                showProgress.value = false;
                uni.showLoading({
                  title: "下载完成，准备安装...",
                  mask: true
                });
                uni.openDocument({
                  filePath: downloadRes.tempFilePath,
                  success: () => {
                    formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:153", "打开文件成功");
                    emit("update-completed");
                  },
                  fail: (err) => {
                    formatAppLog("error", "at components/VersionChecker/VersionChecker.vue:157", "打开文件失败:", err);
                    uni.showToast({
                      title: "安装更新失败",
                      icon: "none",
                      duration: 2e3
                    });
                    emit("update-failed", err);
                  },
                  complete: () => {
                    uni.hideLoading();
                  }
                });
              }, 500);
            } else {
              formatAppLog("error", "at components/VersionChecker/VersionChecker.vue:171", "下载失败，状态码:", downloadRes.statusCode);
              updateProgressDisplay(0);
              showProgress.value = false;
              uni.showToast({
                title: "下载更新失败",
                icon: "none",
                duration: 2e3
              });
              emit("update-failed", { statusCode: downloadRes.statusCode });
            }
          },
          fail: (err) => {
            clearInterval(progressInterval);
            formatAppLog("error", "at components/VersionChecker/VersionChecker.vue:184", "下载失败:", err);
            updateProgressDisplay(0);
            showProgress.value = false;
            uni.showToast({
              title: "下载更新失败",
              icon: "none",
              duration: 2e3
            });
            emit("update-failed", err);
          },
          onProgressUpdate: (res) => {
            formatAppLog("log", "at components/VersionChecker/VersionChecker.vue:195", "真实下载进度:", res.progress);
            updateProgressDisplay(res.progress);
          }
        });
      };
      __expose({
        checkVersionUpdate
      });
      const __returned__ = { props, emit, showProgress, downloadProgress, get progressInterval() {
        return progressInterval;
      }, set progressInterval(v) {
        progressInterval = v;
      }, get actualProgress() {
        return actualProgress;
      }, set actualProgress(v) {
        actualProgress = v;
      }, updateProgressDisplay, checkVersionUpdate, startUpdate, ref: vue.ref, nextTick: vue.nextTick, get get_version() {
        return get_version;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createCommentVNode(" 自定义进度条弹窗 "),
        $setup.showProgress ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "progress-modal"
        }, [
          vue.createElementVNode("view", { class: "progress-content" }, [
            vue.createElementVNode("text", { class: "progress-title" }, "正在更新"),
            vue.createElementVNode("view", { class: "progress-bar" }, [
              vue.createElementVNode("view", { class: "progress-track" }),
              vue.createElementVNode(
                "view",
                {
                  class: "progress-fill",
                  style: vue.normalizeStyle({ width: $setup.downloadProgress + "%" })
                },
                null,
                4
                /* STYLE */
              )
            ]),
            vue.createElementVNode(
              "text",
              { class: "progress-text" },
              vue.toDisplayString($setup.downloadProgress) + "%",
              1
              /* TEXT */
            )
          ])
        ])) : vue.createCommentVNode("v-if", true)
      ],
      2112
      /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
    );
  }
  const VersionChecker = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-a30d51da"], ["__file", "X:/BloodSpider/Web/女友音乐/components/VersionChecker/VersionChecker.vue"]]);
  const _imports_0 = "/static/images/cp.png";
  const _sfc_main$1 = {
    __name: "my",
    setup(__props, { expose: __expose }) {
      __expose();
      const userName = vue.ref("爱音乐群众");
      const appVersion = vue.ref("");
      const versionChecker = vue.ref(null);
      onLoad(() => {
        uni.hideTabBar();
        getAppVersion();
      });
      const getAppVersion = () => {
        try {
          const systemInfo = uni.getSystemInfoSync();
          formatAppLog("log", "at pages/my/my.vue:61", "当前系统: ", systemInfo);
          if (systemInfo.uniPlatform == "app") {
            appVersion.value = systemInfo.appWgtVersion;
          } else if (systemInfo.uniPlatform == "web") {
            appVersion.value = systemInfo.appVersion;
          }
        } catch (e) {
          formatAppLog("error", "at pages/my/my.vue:68", "获取系统信息失败:", e);
          appVersion.value = "1.0.0";
        }
      };
      const handleVersionClick = () => {
        if (versionChecker.value) {
          versionChecker.value.checkVersionUpdate();
        }
      };
      const onUpdateCompleted = () => {
        formatAppLog("log", "at pages/my/my.vue:86", "更新完成");
      };
      const onUpdateFailed = (err) => {
        formatAppLog("error", "at pages/my/my.vue:94", "更新失败:", err);
      };
      const __returned__ = { userName, appVersion, versionChecker, getAppVersion, handleVersionClick, onUpdateCompleted, onUpdateFailed, ref: vue.ref, get onLoad() {
        return onLoad;
      }, VersionChecker };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_RemoveTheDefaultNavigationBarHeight = resolveEasycom(vue.resolveDynamicComponent("RemoveTheDefaultNavigationBarHeight"), __easycom_0);
    const _component_MyTabbar = resolveEasycom(vue.resolveDynamicComponent("MyTabbar"), __easycom_1);
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createVNode(_component_RemoveTheDefaultNavigationBarHeight),
        vue.createElementVNode("view", { class: "my-container" }, [
          vue.createCommentVNode(" 用户卡片 "),
          vue.createElementVNode("view", { class: "user-card" }, [
            vue.createElementVNode("view", { class: "user-avatar" }, [
              vue.createElementVNode("image", {
                src: _imports_0,
                mode: "aspectFill"
              })
            ]),
            vue.createElementVNode("view", { class: "user-info" }, [
              vue.createElementVNode(
                "text",
                { class: "user-name" },
                vue.toDisplayString($setup.userName),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "user-desc" }, "爱音乐，爱生活")
            ])
          ]),
          vue.createCommentVNode(" 设置列表 "),
          vue.createElementVNode("view", { class: "settings-list" }, [
            vue.createElementVNode("view", {
              class: "settings-item",
              onClick: $setup.handleVersionClick
            }, [
              vue.createElementVNode("view", { class: "item-icon" }, [
                vue.createElementVNode("text", { class: "iconfont icon-banben" })
              ]),
              vue.createElementVNode("view", { class: "item-content" }, [
                vue.createElementVNode("text", { class: "item-title" }, "软件版本"),
                vue.createElementVNode(
                  "text",
                  { class: "item-value" },
                  vue.toDisplayString($setup.appVersion),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "item-arrow" }, [
                vue.createElementVNode("text", { class: "iconfont icon-arrow-right" })
              ])
            ])
          ])
        ]),
        vue.createCommentVNode(" 引入版本检查组件 "),
        vue.createVNode($setup["VersionChecker"], {
          ref: "versionChecker",
          currentVersion: $setup.appVersion,
          onUpdateCompleted: $setup.onUpdateCompleted,
          onUpdateFailed: $setup.onUpdateFailed
        }, null, 8, ["currentVersion"]),
        vue.createVNode(_component_MyTabbar)
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const PagesMyMy = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-2f1ef635"], ["__file", "X:/BloodSpider/Web/女友音乐/pages/my/my.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  __definePage("pages/my/my", PagesMyMy);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:5", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:9", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:12", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "X:/BloodSpider/Web/女友音乐/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
