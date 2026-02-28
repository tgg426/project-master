import nprogress from 'nprogress'

// 显示全屏进度条loading
export function showFullLoading() {
    nprogress.start()
}

// 隐藏全屏进度条loading
export function hideFullLoading() {
    nprogress.done()
}