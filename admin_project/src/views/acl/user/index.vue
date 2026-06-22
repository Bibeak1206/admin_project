<template>
  <el-card>
    <el-form :inline="true" class="form">
      <el-form-item label="用户名:">
        <el-input placeholder="请输入用户名" v-model="keyword" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" :disabled="!keyword" @click="search">搜索</el-button>
        <el-button @click="resetData">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>

  <el-card style="margin: 10px 0px;">
    <el-button type="primary" size="default" @click="addUser">添加</el-button>
    <el-button type="danger" size="default" @click="deleteAllUser" :disabled="!selectIdArr.length">批量删除</el-button>
    <!-- table展示用户信息 -->
    <el-table ref="tableRef" border style="margin: 10px 0px;" :data="UserArr" @selection-change="selectChange">
      <el-table-column type="selection" align="center"></el-table-column>
      <el-table-column type="index" label="#" align="center"></el-table-column>
      <el-table-column label="id" prop="id" align="center"></el-table-column>
      <el-table-column label="用户名字" prop="username" show-overflow-tooltip></el-table-column>
      <el-table-column label="用户名称" prop="name" show-overflow-tooltip></el-table-column>
      <el-table-column label="用户角色" prop="roleName" show-overflow-tooltip></el-table-column>
      <el-table-column label="创建时间" prop="createTime" show-overflow-tooltip></el-table-column>
      <el-table-column label="更新时间" prop="updateTime" show-overflow-tooltip></el-table-column>
      <el-table-column label="操作" width="280px" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" icon="UserFilled" @click="SetRole(row)">分配角色</el-button>
          <el-button type="primary" size="small" icon="Edit" @click="updateUser(row)">编辑</el-button>
          <el-popconfirm :title="`确定要删除${row.username}吗？`" @confirm="deleteUser(row.id)" width="260">
            <template #reference>
              <el-button type="danger" size="small" icon="Delete">删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :background="true"
      :page-sizes="[5, 7, 9, 10]" layout="prev, pager, next, jumper, ->, sizes, total" :total="total"
      @current-change="getHasUser" @size-change="handler" />
  </el-card>
  <!-- 抽屉:完成添加新的用户账号|更新已有的账号信息 -->
  <el-drawer v-model="drawer">
    <!-- 头部标题:将来文字内容应该动态的 -->
    <template #header>
      <h4>{{ UserParams.id ? '更新用户' : '添加用户' }}</h4>
    </template>
    <template #default>
      <el-form :model="UserParams" :rules="rules" ref="formRef">
        <el-form-item label="用户姓名:" prop="username">
          <el-input placeholder="请输入用户姓名" v-model="UserParams.username" />
        </el-form-item>
        <el-form-item label="用户昵称:" prop="name">
          <el-input placeholder="请输入用户昵称" v-model="UserParams.name" />
        </el-form-item>
        <el-form-item label="用户密码:" prop="password" v-if="!UserParams.id">
          <el-input placeholder="请输入用户密码" type="password" v-model="UserParams.password" />
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button type="primary" @click="save">保存</el-button>
        <el-button @click="cancelClick">取消</el-button>
      </div>
    </template>
  </el-drawer>
  <!-- 抽屉:分配角色1 -->
  <el-drawer v-model="drawer1">
    <template #header>
      <h4>分配角色用户</h4>
    </template>
    <template #default>
      <el-form>
        <el-form-item label="用户姓名:">
          <el-input v-model="username" disabled />
        </el-form-item>
        <el-form-item label="角色列表:">
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <!-- 全选框单独一行 -->
            <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAllChange">
              全选
            </el-checkbox>
            <!-- 选项列表 -->
            <el-checkbox-group v-model="userRole" @change="handleCheckedCitiesChange">
              <el-checkbox v-for="row in AllRole" :key="row.id" :label="row" :value="row">
                {{ row.roleName }}
              </el-checkbox>
            </el-checkbox-group>
          </div>
        </el-form-item>
      </el-form>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="drawer1 = false">取消</el-button>
        <el-button type="primary" @click="saveRole">确定</el-button>
      </div>
    </template>
  </el-drawer>
</template>


<script setup lang="ts">
import { reactive, ref, nextTick } from 'vue'
import { onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { reqAddOrUpdateUser, reqUserInfo, reqAssignRole, reqDoAssignRole, reqDeleteUser, reqDeleteAllUser } from '@/api/acl/user'
import type { UserResponseData, Records, User, AllRoleResponseData, ALLRole } from '@/api/acl/user/type'
const pageNo = ref<number>(1)
const pageSize = ref<number>(5)
const total = ref<number>(0)
//表单实例
const formRef = ref<any>()
//表格实例
const tableRef = ref<any>()
//收集用户账号信息
let UserParams = reactive<User>({
  username: '',
  name: '',
  password: ''
})
let UserArr = ref<Records>([])
//存储选中的用户ID列表
let selectIdArr = ref<any[]>([])
//控制抽屉显示与隐藏
let drawer = ref<boolean>(false)
//控制分配角色抽屉显示与隐藏
let drawer1 = ref<boolean>(false)
//用户姓名
let username = ref<string>('')
//测试复选框代码
//全选复选框收集数据:是否全选
let checkAll = ref<boolean>(false)
//全部职位(角色对象数组)
let AllRole = ref<ALLRole>([])
//用户已选中的职位(角色对象数组)
let userRole = ref<ALLRole>([])
//设置不确定状态,仅负责样式控制
const isIndeterminate = ref<boolean>(true)
//当前正在分配角色的用户ID
let currentUserId = ref<number>(0)
const keyword = ref<any>('')
const getHasUser = async (pager = 1) => {
  pageNo.value = pager
  const result: UserResponseData = await reqUserInfo(pageNo.value, pageSize.value, keyword.value)
  if (result.code === 200) {
    total.value = result.data.total
    UserArr.value = result.data.records
  }
}
onMounted(() => {
  getHasUser()
})
const handler = (val: number) => {
  pageSize.value = val
  getHasUser()
}
//搜索按钮的回调
const search = () => {
  getHasUser()
  keyword.value = ''
}
//重置按钮的回调
const resetData = () => {
  keyword.value = ''
  getHasUser()
}
//抽屉确认按钮的回调
const save = async () => {
  //校验表单
  await formRef.value.validate()
  //校验通过,提交表单
  let result: UserResponseData = await reqAddOrUpdateUser(UserParams)
  if (result.code === 200) {
    ElMessage.success('操作成功')
    //清空表单数据
    drawer.value = false;
    window.location.reload()
  }
  else {
    ElMessage.error('操作失败')
  }
  drawer.value = false;
}
//自定义校验规则
const validateUsername = (rule: any, val: string, callback: any) => {
  if (val.length < 5) {
    callback(new Error('用户名字长度至少为5个字符'))
  }
  else {
    callback()
  }
}
const validateName = (rule: any, val: string, callback: any) => {
  if (val.length < 5) {
    callback(new Error('用户昵称长度至少为5个字符'))
  }
  else {
    callback()
  }
}
const validatePassword = (rule: any, val: string, callback: any) => {
  if (val.length < 5) {
    callback(new Error('用户密码长度至少为5个字符'))
  }
  else {
    callback()
  }
}
//表单校验规则
const rules = ({
  username: [{ required: true, trigger: 'blur', validator: validateUsername }],
  name: [{ required: true, trigger: 'blur', validator: validateName }],
  password: [{ required: true, trigger: 'blur', validator: validatePassword }],
})
//添加用户按钮的回调
const addUser = () => {

  //抽屉显示出来
  Object.assign(UserParams, {
    username: '',
    name: '',
    password: ''
  })
  drawer.value = true;
  nextTick(() => {
    formRef.value.resetFields()
  })
}
//更新已有的用户按钮的回调
//row:即为已有用户的账号信息
const updateUser = (row: any) => {
  //抽屉显示出来
  Object.assign(UserParams, row)
  drawer.value = true;
}
//抽屉取消按钮的回调
const cancelClick = () => {
  drawer.value = false;
}
//分配角色按钮回调
const SetRole = async (row: any) => {
  // 使用传入的 row.id，而不是 UserParams.id
  currentUserId.value = row.id
  username.value = row.username
  let result: AllRoleResponseData = await reqAssignRole(row.id)
  console.log(result);
  if (result.code === 200) {
    AllRole.value = result.data.allRolesList
    userRole.value = result.data.assignRoles
    // 初始化全选状态
    checkAll.value = false
    isIndeterminate.value = true
  }
  drawer1.value = true;
}
//全选复选框的chang事件
const handleCheckAllChange = (val: boolean) => {
  userRole.value = val ? AllRole.value : [];
  isIndeterminate.value = false;
}
//底部的复选框change事件
const handleCheckedCitiesChange = (value: ALLRole) => {
  //已经勾选的这些项目的长度
  const checkedCount = value.length;
  checkAll.value = checkedCount === AllRole.value.length;
  //顶部的复选框不确定的样式
  isIndeterminate.value = !(checkedCount === AllRole.value.length);
}

//保存分配角色
const saveRole = async () => {
  // 从 userRole 中提取选中的角色 ID 列表
  let roleIdList: number[] = userRole.value.map((item) => item.id!)
  let result = await reqDoAssignRole({ userId: currentUserId.value, roleIdList })
  if (result.code === 200) {
    ElMessage.success('分配角色成功')
    drawer1.value = false
    // 刷新用户列表
    getHasUser()
    // getHasUser(pageNo.value, pageSize.value)
  } else {
    ElMessage.error('分配角色失败')
  }
}
const deleteUser = async (userId: number) => {
  let result: any = await reqDeleteUser(userId)
  if (result.code === 200) {
    ElMessage.success('删除成功')
    // 刷新用户列表
    getHasUser(UserArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
  } else {
    ElMessage.error('删除失败')
  }
}
//table复选框勾选的时候会触发的事件
const selectChange = (value: any) => {
  selectIdArr.value = value;
}
//批量删除用户账号
const deleteAllUser = async () => {
  let idlist: any = selectIdArr.value.map(item => {
    return item.id as number
  });
  console.log(idlist);
  let result: any = await reqDeleteAllUser(idlist)
  if (result.code === 200) {
    ElMessage.success('删除成功')
    // 刷新用户列表
    getHasUser()
  } else {
    ElMessage.error('删除失败')
  }
}


</script>


<style scoped lang="scss">
.form {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>