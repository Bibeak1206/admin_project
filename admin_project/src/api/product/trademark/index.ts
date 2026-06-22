//品牌接口模块
import request from '@/utils/request'
import type { TrademarkResponseData } from './type'

enum API {
  Trademark_URL = '/admin/product/baseTrademark/',
  AddTrademark_URL = '/admin/product/baseTrademark/save',
  UpdateTrademark_URL = '/admin/product/baseTrademark/update',
  DeleteTrademark_URL = '/admin/product/baseTrademark/remove/',
}
// 获取品牌接口方法:
// page 默认第一页
// limit 默认每页显示几个品牌的数据
export const reqGetTrademark = (page: number, limit: number) =>
  request.get<any, TrademarkResponseData>(
    API.Trademark_URL + `${page}/${limit}`,
  )

export const reqUpdateTrademark = (data: any) => {
  if (data.id) {
    // 更新修改品牌:
    return request.put<any, any>(API.UpdateTrademark_URL, data)
  } else return request.post<any, any>(API.AddTrademark_URL, data)
}
// 删除品牌接口方法:
export const reqDeleteTrademark = (id: number) => {
  return request.delete<any, any>(API.DeleteTrademark_URL + id)
}
