//书写属性平台接口api
import request from '@/utils/request'
import type {
  CategoryResponseData,
  AttrResponseData,
  AttrInfo,
} from './type.ts'
enum API {
  C1_URL = '/admin/product/getCategory1',
  C2_URL = '/admin/product/getCategory2/',
  C3_URL = '/admin/product/getCategory3/',
  ATTR_URL = '/admin/product/attrInfoList/',
  Update_URL = '/admin/product/saveAttrInfo',
  Delete_URL = '/admin/product/deleteAttr/',
}

export const reqCategory1 = () =>
  request.get<any, CategoryResponseData>(API.C1_URL)
export const reqCategory2 = (id: number | string) =>
  request.get<any, CategoryResponseData>(API.C2_URL + id)
export const reqCategory3 = (id: number | string) =>
  request.get<any, CategoryResponseData>(API.C3_URL + id)
export const reqAttr = (
  c1Id: number | string,
  c2Id: number | string,
  c3Id: number | string,
) =>
  request.get<any, AttrResponseData>(API.ATTR_URL + `${c1Id}/${c2Id}/${c3Id}`)
//新增或更新属性接口
export const reqUpdateAttr = (data: AttrInfo) =>
  request.post<any, any>(API.Update_URL, data)
//删除属性接口
export const reqRemoveAttr = (attrId: number) =>
  request.delete<any, any>(API.Delete_URL + attrId)
