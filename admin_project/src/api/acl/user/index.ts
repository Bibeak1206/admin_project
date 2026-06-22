import request from '@/utils/request'
import type { UserResponseData, User, AllRoleResponseData } from './type'

enum API {
  //获取全部已有用户账号信息
  ALLUSER_URL = '/admin/acl/user/',
  //添加一个新的用户账号
  ADDUSER_URL = '/admin/acl/user/save',
  //更新已有的用户账号
  UPDATEUSER_URL = '/admin/acl/user/update',
  //分配角色（获取用户已有角色和全部角色列表）
  ALLROLE_URL = '/admin/acl/user/toAssign/',
  //保存用户角色分配
  DOASSIGNROLE_URL = '/admin/acl/user/doAssignRole',
  //删除用户账号
  DELETEUSER_URL = '/admin/acl/user/remove/',
  //批量删除用户账号
  DELETEALLUSER_URL = '/admin/acl/user/batchRemove'
}
//获取用户账号信息的接口
export const reqUserInfo = (page: number, limit: number, username?: string) => {
  let url = API.ALLUSER_URL + `${page}/${limit}`
  if (username) {
    url += `?username=${username}`
  }
  return request.get<any, UserResponseData>(url)
}
//添加用户与更新已有用户的接口
export const reqAddOrUpdateUser = (data: User) => {
  //携带参数有ID更新
  if (data.id) {
    return request.put<any, any>(API.UPDATEUSER_URL, data);
  } else {
    return request.post<any, any>(API.ADDUSER_URL, data);
  }
}

//获取用户已分配角色和全部角色列表
export const reqAssignRole = (userId: number) => request.get<any, AllRoleResponseData>(API.ALLROLE_URL + userId);
//保存用户角色分配
export const reqDoAssignRole = (data: { userId: number; roleIdList: number[] }) =>
  request.post<any, any>(API.DOASSIGNROLE_URL, data);
//删除用户账号
export const reqDeleteUser = (userId: number) => request.delete<any, any>(API.DELETEUSER_URL + userId);
//批量删除用户账号
export const reqDeleteAllUser = (idlist: number[]) => request.delete<any, any>(API.DELETEALLUSER_URL, { data: idlist });
