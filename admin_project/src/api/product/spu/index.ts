import request from '@/utils/request'
import type {
  SkuData,
  HasSpuResponseData,
  AllTrademark,
  AllSaleAttrResponseData,
  SpuImageList,
  SpuSaleResponseData,
  SpuData,
  SkuInfoData,
} from '@/api/product/spu/type'
enum API {
  HasSpu_URL = '/admin/product/',
  AllTrademark_URL = '/admin/product/baseTrademark/getTrademarkList',
  SpuImageList_URL = '/admin/product/spuImageList/',
  SpuSaleAttrList_URL = '/admin/product/spuSaleAttrList/',
  ALLSALEATTR_URL = '/admin/product/baseSaleAttrList',
  // 新增 SPU
  ADDSPU_URL = '/admin/product/saveSpuInfo',
  // 更新 SPU
  UPSPU_URL = '/admin/product/updateSpuInfo',
  // 删除 SPU
  DELETE_SPU_URL = '/admin/product/deleteSpu/',
  ADDSKU_URL = '/admin/product/saveSkuInfo',
  // 根据 SPU ID 查询 SPU 详情
  SKU_INFO_URL = '/admin/product/findBySpuId/',
 }
export const reqHasSpu = (
  page: number | string,
  limit: number | string,
  category3Id: number | string,
) =>
  request.get<HasSpuResponseData, any>(
    API.HasSpu_URL + `${page}/${limit}?category3Id=${category3Id}`,
  )

export const reqAllTrademark = () =>
  request.get<AllTrademark, any>(API.AllTrademark_URL)
export const reqSpuImageList = (id: number) =>
  request.get<any, SpuImageList>(API.SpuImageList_URL + id)
export const reqSpuSaleAttrList = (id: number) =>
  request.get<any, SpuSaleResponseData>(API.SpuSaleAttrList_URL + id)
export const reqAllSaleAttr = () =>
  request.get<any, AllSaleAttrResponseData>(API.ALLSALEATTR_URL)
export const reqAdd_updateSpu = (data: SpuData) => {
  if (data.id) {
    return request.post<any, any>(API.UPSPU_URL, data)
  }
  return request.post<any, any>(API.ADDSPU_URL, data)
}
export const reqDeleteSpu = (id: number) =>
  request.delete<any, any>(API.DELETE_SPU_URL + id)

export const reqAddSku = (data: SkuData) =>
  request.post<any, any>(API.ADDSKU_URL, data)
export const reqSkuList = (spuId: number|string) =>
  request.get<any, SkuInfoData>(API.SKU_INFO_URL + spuId)

export const reqDeleteSku = (id: number) =>
  request.delete<any, any>(API.DELETE_SPU_URL + id)
