import axios from '@/https/axios'

// 获取公告列表
export function getCouponList(page) {
    return axios.get(`admin/coupon/${page}`)
}

// 新增公告列表
export function createCoupon(data) {
    return axios.post(`admin/coupon`, data)
}

// 修改公告列表
export function updateCoupon(id, data) {
    return axios.post("admin/coupon/" + id, data)
}

// 删除公告列表
export function deleteCoupon(id) {
    return axios.post(`/admin/coupon/${id}/delete`)
}

// 修改状态
export function updateCouponStatus(id, status = 0) {
    return axios.post(`admin/coupon/${id}/update_status`, status)
}