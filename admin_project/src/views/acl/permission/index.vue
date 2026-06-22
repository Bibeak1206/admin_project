<template>
  <el-card>
    <el-table :data="permissionArr" style="width: 100%; margin-bottom: 20px" row-key="id" border>
      <el-table-column label="名称" prop="name"></el-table-column>
      <el-table-column label="权限值" prop="code"></el-table-column>
      <el-table-column label="修改时间" prop="updateTime"></el-table-column>
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button type="primary" size="mini" plain :disabled="row.level == 4" @click="addPermission(row)">{{
            row.level == 3 ? '添加功能' : '添加菜单'
          }}</el-button>
          <el-button type="warning" size="mini" plain :disabled="row.level == 1"
            @click="updatatePermission(row)">编辑</el-button>
          <el-popconfirm :title="`确定要删除${row.name}吗？`" @confirm="removePermission(row.id)" width="260">
            <template #reference>
              <el-button type="danger" size="mini" :disabled="row.level == 1">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
  <!-- 对话框组件:dialog -->
  <el-dialog v-model="dialogVisible" :title="Menudata.id ? '更新菜单' : '添加菜单'">
    <el-form :model="Menudata" :rules="rules" ref="formRef" label-width="80px">
      <el-form-item label="名称" prop="name">
        <el-input v-model="Menudata.name" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item label="权限值" prop="code">
        <el-input v-model="Menudata.code" placeholder="请输入权限值"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="confirm" :disabled="!validated">确定</el-button>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { ref, onMounted, reactive, watch, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
//引入获取菜单请求API  
import { reqAllPermission, reqAddOrUpdateMenu, reqRemoveMenu } from '@/api/acl/menu'
//引入ts类型
import type { PermissionResponseData, PermissionList, MenuParams, Permission } from '@/api/acl/menu/type'
onMounted(() => {
  getHasPermission()
})
const Menudata = reactive<MenuParams>({
  name: '',
  code: '',
  level: 0,
  pid: 0
})
const dialogVisible = ref<boolean>(false)
const permissionArr = ref<PermissionList>([])
const formRef = ref()
const validated = ref(false)

// 表单校验规则
const rules = {
  name: [{ required: true, trigger: 'blur', message: '名称不能为空' }],
  code: [{ required: true, trigger: 'blur', message: '权限值不能为空' }],
}

// 实时校验表单
watch(() => [Menudata.name, Menudata.code], () => {
  if (formRef.value) {
    formRef.value.validate((valid: boolean) => {
      validated.value = valid
    })
  }
})
//获取菜单列表
const getHasPermission = async () => {
  const res: PermissionResponseData = await reqAllPermission()
  if (res.code === 200) {
    permissionArr.value = res.data
  }
}
const addPermission = (row: Permission) => {
  Object.assign(Menudata, { id: undefined, name: '', code: '', level: 0, pid: 0 })
  dialogVisible.value = true
  Menudata.level = row.level + 1
  Menudata.pid = (row.id as number)
  validated.value = false
  nextTick(() => {
    formRef.value?.clearValidate()
  })
}
const updatatePermission = (row: Permission) => {
  dialogVisible.value = true
  Object.assign(Menudata, row)
  nextTick(() => {
    formRef.value?.clearValidate()
  })
}
//确定按钮:添加或更新菜单
const confirm = async () => {
  await formRef.value.validate()
  try {
    let result = await reqAddOrUpdateMenu(Menudata)
    if (result.code === 200) {
      dialogVisible.value = false
      ElMessage({ type: 'success', message: Menudata.id ? '更新成功' : '添加成功' })
      // 再次更新获取菜单列表
      getHasPermission()
    } else {
      ElMessage({ type: 'error', message: Menudata.id ? '更新失败' : '添加失败' })
    }
  } catch {
    ElMessage({ type: 'error', message: '操作失败' })
  }
}

// 删除菜单
const removePermission = async (id: number) => {
  const result = await reqRemoveMenu(id)
  if (result.code === 200) {
    ElMessage({ type: 'success', message: '删除成功' })
    getHasPermission()
  } else {
    ElMessage({ type: 'error', message: '删除失败' })
  }
}

</script>
<style scoped></style>
