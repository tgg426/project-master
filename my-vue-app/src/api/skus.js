import axios from '@/https/axios'

// 获取规格列表
export function getSkusList(page) {
    return axios.get(`admin/skus/${page}`)
}

// 新增规格列表
export function createSkus(data) {
    return axios.post(`admin/skus`, data)
}

// 修改规格列表
export function updateSkus(id, data) {
    return axios.post(`admin/skus/${id}`, data)
}

// 修改规格状态
export function updateSkusStatus(id, status) {
    return axios.post(`admin/skus/${id}/update_status`, {
        status
    })
}

// 删除规格
export function deleteSkus(ids) {
    ids = !Array.isArray(ids) ? [ids] : ids
    console.log(ids);
    return axios.post(`admin/skus/delete_all`, {
        ids
    })
}

export function chooseAndSetGoodsSkusCard(id, data) {
    return axios.post(`/admin/goods_skus_card/${id}/set`, data)
}