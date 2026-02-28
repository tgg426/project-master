import axios from '@/https/axios'

// 获取商品分类列表
export function getCateGoryList() {
    return axios.get('/admin/category')
}


// 新增商品分类列表
export function createCategory(data) {
    return axios.post(`/admin/category`, data)
}
// 修改商品分类列表
export function updateCategory(id, data) {
    return axios.post(`/admin/category/${id}`, data)
}

// 修改商品分类状态
export function updateCategoryStatus(id, status) {
    return axios.post(`/admin/category/${id}/update_status`, {
        status
    })
}

// 删除商品分类
export function deleteCategory(id) {
    return axios.post(`/admin/category/${id}/delete`)
}

// 获取分类关联产品列表
export function getCateGoryGoods(id) {
    return axios.get(`/admin/app_category_item/list?category_id=${id}`)
}

// 删除商品分类
export function deleteCategoryGoods(id) {
    return axios.post(`/admin/app_category_item/${id}/delete`)
}


// 删除商品分类
export function connectCategoryGoods(data) {
    return axios.post(`/admin/app_category_item`, data)
}
