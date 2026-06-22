<template>
  <div>
    <!-- category组件 -->
    <category :scene="scene"></category>
    <el-card style="margin: 10px 0">
      <div v-show="scene == 0">
        <el-button
          type="primary"
          size="default"
          icon="Plus"
          :disabled="!categoryStore.c3id"
          @click="addAttr"
        >
          添加属性
        </el-button>
        <el-table border style="margin: 10px 0" :data="attrList">
          <el-table-column
            label="序号"
            type="index"
            align="center"
            width="90px"
          ></el-table-column>
          <el-table-column
            label="属性名称"
            width="130px"
            prop="attrName"
          ></el-table-column>
          <el-table-column label="属性值名称">
            <template #default="{ row, index }">
              <el-tag
                v-for="item in row.attrValueList"
                :key="item.id"
                style="margin: 5px"
              >
                {{ item.valueName }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="130px">
            <template #default="{ row, index }">
              <el-button
                type="primary"
                size="small"
                icon="Edit"
                @click="updateAttr(row)"
              ></el-button>
              <el-popconfirm
                :title="`确定删除${row.attrName}?`"
                @confirm="deleteAttr(row.id)"
              >
                <template #reference>
                  <el-button
                    type="danger"
                    size="small"
                    icon="Delete"
                  ></el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div v-show="scene == 1">
        <!-- 属性添加与修改属性的结构: -->
        <el-form :inline="true">
          <el-form-item label="属性名称">
            <el-input
              placeholder="请您输入属性名称"
              v-model="attrsParams.attrName"
            ></el-input>
          </el-form-item>
        </el-form>
        <el-button
          type="primary"
          icon="Plus"
          :disabled="!attrsParams.attrName"
          @click="addAttrValue"
        >
          添加属性值
        </el-button>
        <el-button type="danger" @click="cancel">取消</el-button>
        <!-- 属性值表格 -->
        <el-table
          border
          style="margin: 10px 0"
          :data="attrsParams.attrValueList"
        >
          <el-table-column
            label="序号"
            width="80"
            align="center"
            type="index"
          ></el-table-column>
          <!-- 属性值名称对象 -->
          <el-table-column label="属性值名称">
            <template #default="{ row, index }">
              <el-input
                v-if="row.flag"
                v-model="row.valueName"
                placeholder="请您输入属性值名称"
                v-focus
                @blur="check(row)"
              ></el-input>
              <div
                v-else
                style="min-height: 32px; line-height: 32px; cursor: pointer"
                @click="toEdit(row)"
              >
                {{ row.valueName }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80">
            <template #default="{ row, index }">
              <el-button
                type="danger"
                size="small"
                icon="Delete"
                @click="attrsParams.attrValueList.splice(index, 1)"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-button type="primary" @click="saveAttr">保存</el-button>
        <el-button type="danger" @click="cancel">取消</el-button>
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import useCategoryStore from '@/store/modules/Category'
import type {
  AttrResponseData,
  AttrInfo,
  AttrValue,
} from '@/api/product/attr/type.ts'
const categoryStore = useCategoryStore()
import { reqAttr, reqUpdateAttr, reqRemoveAttr } from '@/api/product/attr'
import { watch, ref, reactive, type Directive, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'

watch(
  () => categoryStore.c3id,
  () => {
    // 清空属性列表
    // 监听c3id变化, 当c3id变化时, 刷新属性列表
    if (!categoryStore.c3id) {
      return
    }
    getAttr()
  },
)
let attrList = ref<AttrInfo[]>([])
const getAttr = async () => {
  const { c1id, c2id, c3id } = categoryStore
  let result: AttrResponseData = await reqAttr(c1id, c2id, c3id)
  if (result.code === 200) {
    attrList.value = result.data
    console.log(result.data)
  }
}
let scene = ref(0)

// 自定义聚焦指令
const vFocus: Directive = {
  mounted: (el: HTMLElement) => {
    // el-input 内部有一个 input 元素
    const input = el.querySelector('input')
    if (input) {
      input.focus()
    }
  },
  updated: (el: HTMLElement) => {
    const input = el.querySelector('input')
    if (input) {
      input.focus()
    }
  },
}
// 添加属性值
const addAttr = () => {
  scene.value = 1
  // 每一次点击的时候，先清空一下数据再收集数据
  Object.assign(attrsParams, {
    attrName: '',
    attrValueList: [],
    categoryId: categoryStore.c3id,
    categoryLevel: 3,
  })
}
const updateAttr = (row: AttrInfo) => {
  scene.value = 1

  // 深拷贝
  Object.assign(attrsParams, JSON.parse(JSON.stringify(row)))
}
const cancel = () => {
  scene.value = 0
}
let attrsParams = reactive<AttrInfo>({
  attrName: '',
  attrValueList: [],
  categoryId: '',
  categoryLevel: 3,
})
// 添加属性值名称
const addAttrValue = () => {
  attrsParams.attrValueList.push({
    valueName: '',
    flag: true,
  })
}
const saveAttr = async () => {
  let result: any = await reqUpdateAttr(attrsParams)
  if (result.code === 200) {
    // 切换回展示场景
    scene.value = 0
    // 提示成功信息
    ElMessage({
      type: 'success',
      message: attrsParams.id ? '修改成功' : '添加成功',
    })
    // 刷新属性列表
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: attrsParams.id ? '修改失败' : '添加失败',
    })
  }
}
// 删除属性
const deleteAttr = async (attrId: number) => {
  let result: any = await reqRemoveAttr(attrId)
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: '删除成功',
    })
    // 刷新属性列表
    getAttr()
  } else {
    ElMessage({
      type: 'error',
      message: '删除失败',
    })
  }
}
// 切换显示状态

const toEdit = (row: AttrValue) => {
  row.flag = true
}
const check = (row: AttrValue) => {
  // 如果属性值为空，保持编辑状态，不切换到显示模式
  if (row.valueName.trim() === '') {
    return
  }
  row.flag = false
}
onBeforeUnmount(() => {
  // 组件卸载时, 清空属性列表
  categoryStore.$reset()
})
</script>

<style scoped></style>
