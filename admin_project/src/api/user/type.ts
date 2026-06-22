// //登录接口参数
// export interface loginForm {
//   username: string
//    password: string
// }
// //登录页响应数据参数
// interface datatype{
//   token?: string
//   message?: string
// }
// export interface LoginResponseData {
//   code: number
//   data: datatype
// }
// interface userInfo{
//   userId: number
//   avatar: string
//   username: string
//   desc: string
//   roles: string[]
//   buttons: string[]
//   routes: string[]
//   token: string
// }
// interface user{
//   checkUser: userInfo
// }

// //服务器返回相关信息的数据类型:
//   export interface UserInfoResponseData {
//     code: number
//     data: user
//   }
// 已废除没有mock接口文档下的配置

export interface LoginFormData {
  username: string
  password: string
}
//定义全部接口返回数据共有的数据
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

//继承共有的数据定义:登录接口返回的数据类型
export interface LoginResponseData extends ResponseData {
  data: string
}
export interface UserInfoResponseData extends ResponseData {
  data: {
    routes: string[]
    buttons: string[]
    roles: string[]
    name: string
    avatar: string
  }
}
