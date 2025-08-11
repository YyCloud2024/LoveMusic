// 引入 request 文件
import request from "./request.js";


// 搜索音乐API
export const search_music = (params) => {
	return request({
		url: `/api/music/www_2t58_com/search/`,
		method: 'post',
		data: {
			"music_name": params,
		}
	})
}

// 加载音乐
export const load_music = (music_id) => {
	return request({
		url: `/api/music/www_2t58_com/music/data/`,
		method: 'post',
		data: {
			"music_id": music_id,
		}
	})
}


// 获取翻译语言 /api/translation/m_youdao_com_get_language/
export const get_language = () => {
	return request({
		url: `/api/translation/m_youdao_com_get_language/`,
		method: 'post',
	})
}


// 获取版本
export const get_version = () => {
	return request({
		url: `/api/version/get_all_versions/`,
		method: 'get',
	})
}
