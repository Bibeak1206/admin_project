// import request from '@/utils/request'
// import type { loginForm, LoginResponseData, UserInfoResponseData } from './type'
// enum UserApi {
//   user_Login = '/user/login',
//   user_Info = '/user/info',
// }
// /*
//  *暴露请求函数:
//  * 登录接口方法
//  */
// export const requestUserLogin = (data: loginForm) =>
//   request.post<any,LoginResponseData>(UserApi.user_Login,data)
// export const requestUserInfo = () =>
//   request.get<any,UserInfoResponseData>(UserApi.user_Info)
//
//
import request from '@/utils/request' //响应器请求拦截
import type {
  LoginFormData,
  LoginResponseData,
  UserInfoResponseData,
} from './type'
enum API {
  Login_URL = '/admin/acl/index/login',
  UserInfo_URL = '/admin/acl/index/info',
  Logout_URL = '/admin/acl/index/logout',
}
// 登录接口
export const reqLogin = (data: LoginFormData) =>
  request.post<any, LoginResponseData>(API.Login_URL, data)
// 获取用户信息接口
export const reqUserInfo = () =>
  request.get<any, UserInfoResponseData>(API.UserInfo_URL)
// 退出登录接口
export const reqLogout = () => request.post<any, any>(API.Logout_URL)
