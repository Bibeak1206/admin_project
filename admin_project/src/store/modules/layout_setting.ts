// 关于layout_setting模块
import { defineStore } from 'pinia'

const useLayoutSettingStore = defineStore('SettingStore', {
  state: () => ({
    fold: false,
    refresh: false,
  }),
})

export default useLayoutSettingStore
