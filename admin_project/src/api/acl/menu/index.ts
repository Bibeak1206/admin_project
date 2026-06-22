import request from '@/utils/request'
import type { PermissionResponseData, MenuParams, ResponseData } from './type'
enum API {
  ALL_PERMISSION_URL = '/admin/acl/permission',
  ADDMENU_URL = '/admin/acl/permission/save',
  UPDATE_URL = '/admin/acl/permission/update',
  REMOVE_URL = '/admin/acl/permission/remove/',

 
}

//获取菜单数据
export const reqAllPermission = () => request.get<any, PermissionResponseData>(API.ALL_PERMISSION_URL)

//添加与更新菜单的方法
export const reqAddOrUpdateMenu = (data: MenuParams) => {
  if (data.id) {
    return request.put<any, ResponseData>(API.UPDATE_URL, data)
  } else {
    return request.post<any, ResponseData>(API.ADDMENU_URL, data)
  }
}
//删除菜单的方法
export const reqRemoveMenu = (id: number) => request.delete<any, any>(API.REMOVE_URL + id)
