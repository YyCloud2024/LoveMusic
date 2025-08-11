// 全局请求封装
// const base_url = 'http://154.23.141.13'
const base_url = 'http://192.168.197.30:8892'
// const base_url = 'http://192.168.100.200:8892'
// 请求超出时间
const timeout = 5000
 
// 根据实际修改请求头
const request = (params) => {
	let url = params.url;
	let method = params.method || "get";
	let data = params.data || {};
	let header = {
		'Content-Type': 'application/json;charset=UTF-8',
		...params.header
	}
	if (method == "post") {
		header = {
			'Content-Type': 'application/x-www-form-urlencoded' // 自定义，跟后台约定好传什么格式的
		};
	}
	return new Promise((resolve, reject) => {
		uni.request({
			url: base_url + url,
			method: method,
			header: header,
			data: data,
            timeout,
			success(response) {
				const res = response
				//获取成功
				if (res.statusCode == 200) {
					resolve(res.data);
				}
			},
			fail(err) {
				console.log(err)
				if (err.errMsg.indexOf('request:fail') !== -1) {
					uni.showToast({
						title: '网络异常',
						icon: "error",
						duration: 2000
					})
				} else {
					uni.showToast({
						title: '未知异常',
						duration: 2000
					})
				}
				reject(err);
 
			},
			complete() {
				// 不管成功还是失败都会执行
				uni.hideLoading();
				uni.hideToast();
			}
		});
	}).catch(() => {});
};
 
export default request;