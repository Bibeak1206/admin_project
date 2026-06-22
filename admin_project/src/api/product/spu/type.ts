//服务器返回接口数据类型
export interface ResponseData {
  code: number
  message: string
  ok: boolean
}

// SPU数据的ts类型
export interface SpuData {
  id?: number
  category3Id: string | number
  spuName: string
  description: string
  tmId: number
  spuSaleAttrList: null | SaleAttr[]
  spuImageList: null | SpuImage[]
}

// 数组：元素都是已有SPU数据类型
export type Records = SpuData[]

// 定义获取已有的SPU接口返回的数据ts类型
export interface HasSpuResponseData extends ResponseData {
  data: {
    records: Records
    total: number
    size: number
    current: number
    searchCount: boolean
    pages: number
  }
}

// 定义获取所有品牌接口返回的数据ts类型
export interface TrademarkData {
  id: number
  tmName: string
  ok: boolean
}
export interface AllTrademark extends ResponseData {
  data: TrademarkData[]
}
export interface SpuImage {
  id?: number
  spuId: number
  imgUrl: string
  imgName: string
}
export interface SpuImageList extends ResponseData {
  data: SpuImage[]
}

// 已有的销售属性值对象 ts 类型
export interface SaleAttrValue {
  id?: number
  createTime?: null
  updateTime?: null
  spuId?: number
  baseSaleAttrId: number | string
  saleAttrValueName: string
  saleAttrName?: string
  isChecked?: null
}
// 已有的销售属性值对象 ts 类型
export interface SpuSaleAttrList extends ResponseData {
  data: SaleAttrValue[]
}
export interface SpuSaleAttr extends ResponseData {
  id?: number
  spuId?: number
  baseSaleAttrId?: number
  saleAttrName?: string
  spuSaleAttrValueList: SaleAttrValue[]
}
// 销售属性对象（纯业务数据，不含 ResponseData）
export interface SaleAttr {
  id?: number
  spuId?: number
  baseSaleAttrId?: number
  saleAttrName?: string
  spuSaleAttrValueList: SaleAttrValue[]
  flag?: boolean // 控制编辑模式显示
  saleAttrValue?: string // 临时存储输入的属性值
}
export interface SpuSaleResponseData extends ResponseData {
  data: SpuSaleAttr[]
}
export interface HasSaleAttr {
  id?: number
  name: string
}
// 所有销售属性对象 ts 类型
export interface AllSaleAttrResponseData extends ResponseData {
  data: HasSaleAttr[]
}

//skudata
export interface SkuData {
  category3Id: string | number  // 三级分类的ID
  spuId: string | number        // 已有的SPU的ID
  tmId: string | number         // SPU品牌的ID
  skuName: string               // sku名字
  price: string | number        // sku价格
  weight: string | number       // sku重量
  skuDesc: string               // sku的描述
  skuAttrValueList: {           // 平台属性的收集
    attrId: number | string     // 平台属性的ID
    valueId: number | string    // 属性值的ID
  }[]
  skuSaleAttrValueList: {       // 销售属性
    saleAttrId: number | string    // 属性ID
    saleAttrValueId: number | string  // 属性值的ID
  }[]
  skuDefaultImg: string         // sku图片地址
}

export interface SkuInfoData extends ResponseData {
  data: SkuData[]
}