import axios from '@/https/axios'

// 获取面板信息
export function statistics1() {
    return axios.get("admin/statistics1")
}

// 获取图表信息
export function statistics3(type) {
    return axios.get("admin/statistics3?type=" + type)
}

export function statistics2() {
    return axios.get("admin/statistics2")
}

