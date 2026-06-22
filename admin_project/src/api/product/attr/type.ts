// 分类相关数据的ts类型定义
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}
export interface CategoryObj {
  id: number | string
  name: string
  category1id?: number
  category2id?: number
}

export interface CategoryResponseData extends ResponseData {
  data: CategoryObj[]
}
// 属性相关数据的ts类型定义
export interface AttrValue {
  id?: number | string
  valueName: string
  attrId?: number
  flag?: boolean
}
export type AttrValuelist = AttrValue[]
export interface AttrInfo {
  id?: number
  attrName: string
  categoryId: number | string
  categoryLevel: number
  attrValueList: AttrValuelist
}

export type AttrList = AttrInfo[]
//属性接口返回的数据类型:
export interface AttrResponseData extends ResponseData {
  data: AttrInfo[]
}
