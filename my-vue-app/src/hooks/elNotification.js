import { ElNotification } from 'element-plus'

// 提示
export function elNotification(message, type = "success") {
    return ElNotification({
        message,
        type,
        dangerouslyUseHTMLString: true,
        duration: 3000
    })
}