import axios from '@/https/axios'

// 获取会员等级列表
export function getLevelList(page) {
    return axios.get(`admin/user_level/${page}`)
}

// 新增会员等级列表
export function createLevel(data) {
    return axios.post(`admin/user_level`, data)
}

// 修改会员等级列表
export function updateLevel(id, data) {
    return axios.post(`admin/user_level/${id}`, data)
}

// 修改会员等级状态
export function updateLevelStatus(id, status) {
    return axios.post(`admin/user_level/${id}/update_status`, {
        status
    })
}

// 删除会员等级
export function deleteLevel(id) {
    return axios.post(`admin/user_level/${id}/delete`)
}
