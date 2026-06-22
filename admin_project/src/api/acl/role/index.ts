import request from '@/utils/request'
import type { RoleResponseData, RoleData, MenuResponseData } from './type'

enum API {
  // 获取角色列表（分页）
  ALLROLE_URL = '/admin/acl/role/',
  // 添加角色
  ADDROLE_URL = '/admin/acl/role/save',
  // 更新角色
  UPDATEROLE_URL = '/admin/acl/role/update',
  // 删除角色
  DELETEROLE_URL = '/admin/acl/role/remove/',
  // 分配权限
  ALLPERMISSION_URL = '/admin/acl/permission/toAssign/',
  // 分配权限
  SETPERMISSION_URL = '/admin/acl/permission/doAssign',
}

// 获取角色列表接口（支持搜索）
export const reqAllRoleList = (pageNo: number, limit: number, roleName?: string) => 
  request.get<any, RoleResponseData>(API.ALLROLE_URL + `${pageNo}/${limit}` + (roleName ? `?roleName=${roleName}` : ''))

export const reqAddorUpdateRole = (data: RoleData) => {
  if (data.id) {
    return request.put<any, any>(API.UPDATEROLE_URL, data)
  } else {
    return request.post<any, any>(API.ADDROLE_URL, data)
  }
  } 
export const reqAllMenuList = (userId: number) => request.get<any, MenuResponseData>(API.ALLPERMISSION_URL+userId)
export const reqSetpermission = (roleId: number, permissionId: number[]) =>
  request.post<any, any>(API.SETPERMISSION_URL, null, {
    params: {
      roleId,
      permissionId: permissionId.join(','),
    },
  });

  export const reqDeleteRole = (roleId: number) => request.delete<any, any>(API.DELETEROLE_URL + roleId)