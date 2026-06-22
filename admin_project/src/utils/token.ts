// 封装本地存储和读取数据的方法
export const Set_Token = (token: string) => {
  localStorage.setItem('token', token)
}
export const Get_Token = () => {
  return localStorage.getItem('token')
}
export const Remove_Token = () => {
  localStorage.removeItem('token')
}
