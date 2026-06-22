// 商品管理模块的仓库
import { defineStore } from 'pinia'
import { reqCategory1, reqCategory2, reqCategory3 } from '@/api/product/attr'
import type { CategoryResponseData } from '@/api/product/attr/type.ts'
import type { CategoryState } from '@/store/modules/types/type.ts'
const useCategoryStore = defineStore('category', {
  state: (): CategoryState => ({
    category1List: [],
    c1id: '',
    category2List: [],
    c2id: '',
    category3List: [],
    c3id: '',
  }),
  actions: {
    async getC1() {
      const result: CategoryResponseData = await reqCategory1()
      if (result.code === 200) {
        this.category1List = result.data
      }
    },
    async getC2() {
      const result: CategoryResponseData = await reqCategory2(this.c1id)
      if (result.code === 200) {
        this.category2List = result.data
      }
    },
    async getC3() {
      const result: CategoryResponseData = await reqCategory3(this.c2id)
      if (result.code === 200) {
        this.category3List = result.data
      }
    },
  },
})
export default useCategoryStore
