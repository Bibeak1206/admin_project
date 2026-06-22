import request from '@/utils/request'
import type { SkuResponseData, SkuInfoData } from './type'
enum API {
  SKU_URL = '/admin/product/list/',
  SALE_URL = '/admin/product/onsale',
  CANCELSALE_URL = '/admin/product/cancelSale',
  SKUINFO_URL = '/admin/product/getSkuInfo/',
  DELETE_SPU_URL = '/admin/product/deleteSpu/',
}

// 查询 SKU 列表
export const reqSkuList = (page: number | string, limit: number | string) =>
  request.get<any, SkuResponseData>(API.SKU_URL + `${page}/${limit}`)
export const reqSaleSale = (skuId: number) =>
  request.post<any>(API.SALE_URL + skuId)
export const reqCancelSale = (skuId: number) =>
  request.post<any>(API.CANCELSALE_URL + skuId)
export const reqSkuInfo = (skuId: number) =>
  request.get<any, SkuInfoData>(API.SKUINFO_URL + skuId)
export const reqDeleteSpu = (spuId: number) =>
  request.post<any>(API.DELETE_SPU_URL + spuId)
