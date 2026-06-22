export const getTime = () => {
  const hour = +new Date().toLocaleTimeString('zh-CN', {
    hour: 'numeric',
    hour12: false,
  })
  if (hour <= 9) return '早上'
  if (hour <= 12) return '上午'
  if (hour <= 18) return '下午'
  return '晚上'
}
