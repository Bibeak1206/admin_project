/**
 * 拼接图片完整 URL
 * @param path - 后端返回的图片路径，如 '/api/static/img/sph/20241210/xxx.jpg'
 * @returns 完整的可访问 URL，如 'http://127.0.0.1:10086/static/img/sph/20241210/xxx.jpg'
 */
const staticBaseUrl = import.meta.env.VITE_SERVE || 'http://127.0.0.1:10086'

export const getImageUrl = (path?: string | null): string => {
  if (!path) return ''
  // 去掉 /api 前缀（后端返回格式固定为 /api/...）
  const clean = path.replace(/^\/api(\/)?/, '')
  return staticBaseUrl + clean
}
