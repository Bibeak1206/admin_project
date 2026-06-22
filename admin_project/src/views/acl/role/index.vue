<template>
  <el-card>
    <el-form :inline="true" class="form">
      <el-form-item label="角色名称:">
        <el-input placeholder="请输入角色名称" v-model="keyword" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :disabled="!keyword" @click="search">搜索</el-button>
        <el-button @click="resetData">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>

  <el-card style="margin: 10px 0px;">
    <el-button type="primary" size="default" icon="Plus" @click="addRole">添加角色</el-button>

    <!-- table展示角色信息 -->
    <el-table border style="margin: 10px 0px;" :data="roleArr">
      <el-table-column type="index" label="#" align="center"></el-table-column>
      <el-table-column label="id" prop="id" align="center"></el-table-column>
      <el-table-column label="角色名称" prop="roleName" show-overflow-tooltip></el-table-column>
      <el-table-column label="创建时间" prop="createTime" show-overflow-tooltip></el-table-column>
      <el-table-column label="更新时间" prop="updateTime" show-overflow-tooltip></el-table-column>
      <el-table-column label="操作" width="280px" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" icon="Avatar" @click="setPermission(row)">权限分配</el-button>
          <el-button type="primary" size="small" icon="Edit" @click="updateRole(row)">编辑</el-button>
          <el-popconfirm :title="`确定要删除${row.roleName}吗？`" @confirm="deleteRole(row.id)" width="260">
            <template #reference>
              <el-button type="danger" size="small" icon="Delete">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :background="true"
      :page-sizes="[5, 7, 9, 10]" layout="prev, pager, next, jumper, ->, sizes, total" :total="total"
      @current-change="getHasRole" @size-change="handleSizeChange" />
  </el-card>

  <!-- 抽屉:完成添加新的角色|更新已有的角色信息 -->
  <el-dialog v-model="drawer">
    <!-- 头部标题 -->
    <template #header>
      <h4>{{ roleParams.id ? '更新角色' : '添加角色' }}</h4>
    </template>
    <template #default>
      <el-form :model="roleParams" :rules="rules" ref="formRef">
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="roleParams.roleName" placeholder="请输入角色名称"></el-input>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div style="display: flex; justify-content: flex-end;">
        <el-button @click="cancel">取消</el-button>
        <el-button type="primary" :disabled="!isFormValid" @click="save">确定</el-button>
      </div>
    </template>
  </el-dialog>

  <!-- 分配权限对话框 -->
  <el-drawer v-model="drawer1" title="分配菜单与按钮的权限" width="500px">
    <template #header>
      <h4>分配菜单与按钮的权限</h4>
    </template>
    <template #default>
      <!-- 树形控件 -->
      <el-tree :data="menuArr" show-checkbox node-key="id" default-expand-all :default-checked-keys="selectArr"
        :props="defaultProps" ref="treeRef" />
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer1 = false">取消</el-button>
        <el-button type="primary" @click="handler">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref, reactive, nextTick, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { reqAllRoleList, reqAddorUpdateRole, reqAllMenuList, reqSetpermission, reqDeleteRole } from '@/api/acl/role'
import type { RoleResponseData, Records, RoleData, MenuResponseData, MenuList } from '@/api/acl/role/type'

// 分页器数据
const pageNo = ref<number>(1) //当前页码
const pageSize = ref<number>(5) //每一页展示几条数据
// 搜索关键字
const keyword = ref<string>('')
const drawer1 = ref<boolean>(false)
// 存储全部角色的数组
const total = ref<number>(0) //总条数
const roleArr = ref<Records>([])
// 控制抽屉显示与隐藏
const drawer = ref<boolean>(false)

// 收集新增角色|修改已有角色参数
let roleParams = reactive<RoleData>({
  roleName: '',
})

// 获取表单组件实例
const formRef = ref<any>()

// 获取树形组件实例
const treeRef = ref<any>()

// 表单是否校验通过（用于控制确定按钮的禁用状态）
const isFormValid = ref<boolean>(false)

// 存储所有菜单数据
const menuArr = ref<MenuList>([])

// 存储当前角色已选中的菜单ID数组
const selectArr = ref<number[]>([])

// 树形控件的属性配置
const defaultProps = {
  children: 'children',
  label: 'name',
}

// 分配权限按钮回调
const currentRoleId = ref<number>(0)
const setPermission = async (row: RoleData) => {
  drawer1.value = true
  // 记录当前操作的角色ID
  currentRoleId.value = row.id as number
  // 清空之前选中的数据
  selectArr.value = []
  Object.assign(roleParams, row)
  let result: MenuResponseData = await reqAllMenuList(currentRoleId.value)
  if (result.code === 200) {
    menuArr.value = result.data
    // 获取当前角色已分配的菜单ID
    selectArr.value = filterSelectArr(menuArr.value, [])
  }
}

// 递归过滤出已选中的菜单ID
const filterSelectArr = (menuArr: MenuList, initArr: number[]): number[] => {
  menuArr.forEach((item) => {
    if (item.select && item.level === 4) {
      initArr.push(item.id)
    }
    if (item.children && item.children.length > 0) {
      filterSelectArr(item.children, initArr)
    }
  })
  return initArr
}

// 确定分配权限
const handler = async () => {
  // 获取选中的节点keys
  const checkedKeys = treeRef.value?.getCheckedKeys() || []
  // 获取半选中的节点keys（父节点部分子节点被选中时）
  const halfCheckedKeys = treeRef.value?.getHalfCheckedKeys() || []

  // 合并全选和半选的权限ID
  const permissionIds = [...checkedKeys, ...halfCheckedKeys] as number[]

  // 调用后端接口保存权限分配
  const result = await reqSetpermission(currentRoleId.value, permissionIds)
  if (result.code === 200) {
    ElMessage.success('权限分配成功')
    drawer1.value = false
    // 刷新当前页面
    setTimeout(() => {
      getHasRole()
    }, 500)
  } else {
    ElMessage.error('权限分配失败')
  }
}

// 自定义校验规则的回调
const validatorRoleName = (rule: any, value: any, callBack: any) => {
  if (value.trim().length >= 2 && value.trim().length <= 10) {
    isFormValid.value = true
    callBack()
  } else {
    isFormValid.value = false
    callBack(new Error('角色名称长度在2到10个字符'))
  }
}

// 表单校验规则
const rules = ({
  roleName: [
    { required: true, trigger: 'blur', message: '角色名称不能为空' },
    { validator: validatorRoleName, trigger: 'blur' },
  ],
})

// 获取角色列表数据
const getHasRole = async (pager = 1) => {
  pageNo.value = pager
  const result: RoleResponseData = await reqAllRoleList(pageNo.value, pageSize.value, keyword.value)
  if (result.code === 200) {
    total.value = result.data.total
    roleArr.value = result.data.records
  }
}

onMounted(() => {
  getHasRole()
})

// 分页器下拉菜单触发
const handleSizeChange = (val: number) => {
  pageSize.value = val
  getHasRole()
}

// 搜索按钮回调
const search = () => {
  getHasRole()
  keyword.value = ''
}

// 重置按钮回调
const resetData = () => {
  keyword.value = ''
  getHasRole(1)
}

// 添加角色按钮回调
const addRole = () => {
  // 清空数据
  Object.assign(roleParams, {
    id: undefined,
    roleName: '',
  })
  // 重置表单校验状态
  isFormValid.value = false
  // 打开抽屉
  drawer.value = true
  // 清除校验结果
  nextTick(() => {
    formRef.value?.clearValidate()
  })
}

// 编辑已有角色
const updateRole = (row: RoleData) => {
  // 打开抽屉
  drawer.value = true
  Object.assign(roleParams, row)
  // 编辑时需要根据当前值重新校验
  nextTick(() => {
    formRef.value?.validateField('roleName')
  })
}

// 取消按钮回调
const cancel = () => {
  drawer.value = false
}

// 删除角色
const deleteRole = async (id: number) => {
  const result = await reqDeleteRole(id)
  if (result.code === 200) {
    ElMessage.success('删除成功')
    // 删除后判断当前页是否还有数据，没有则返回上一页
    getHasRole(roleArr.value.length > 1 ? pageNo.value : pageNo.value - 1 || 1)
  } else {
    ElMessage.error('删除失败')
  }
}

// 确定按钮回调（添加或更新）
const save = async () => {
  await formRef.value.validate()
  // 发送请求
  const result = await reqAddorUpdateRole(roleParams)
  if (result.code === 200) {
    //有id说明是更新操作,没有是添加操作
    ElMessage.success(roleParams.id ? '更新成功' : '添加成功')
    // 关闭抽屉
    drawer.value = false
    // 刷新列表
    getHasRole()
  }
}

</script>

<style scoped></style>
