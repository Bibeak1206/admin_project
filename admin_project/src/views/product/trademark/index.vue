<template>
  <div>
    <el-card class="box-card">
      <!-- 卡片顶部添加品牌按钮 -->
      <el-button type="primary" size="default" icon="Plus" @click="addTrademark">
        添加品牌
      </el-button>
      <!-- 表格组件：用于展示已有得平台数据  column列竖|  row行 一 -->
      <el-table style=" margin: 10px 0px" border :data="trademarkList">
        <el-table-column label="序号" width="80" align="center" type="index"></el-table-column>
        <el-table-column label="品牌名称">
          <template #default="{ row, $index }">
            <pre style="color: brown">{{ row.tmName }}</pre>
          </template>
        </el-table-column>
        <el-table-column label="品牌logo" prop="logo">
          <template #default="{ row, $index }">
            <img :src="row.logoUrl" alt="" style="width: 80px; height: 80px; border-radius: 45%" />
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #default="{ row, $index }">
            <el-button v-has="'btn.Trademark.update'" type="primary" size="small" icon="Edit"
              @click="updateTrademark(row)">
              编辑
            </el-button>
            <el-popconfirm :title="`确认要删除${row.tmName}吗？`" width="200px" icon="Delete"
              @confirm="deleteTrademark(row.id)">
              <template #reference>
                <el-button v-has="'btn.Trademark.remove'" type="danger" size="small" icon="Delete">
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页组件 -->
      <el-pagination v-model:current-page="pageNo" v-model:page-size="limit" :page-sizes="[3, 4, 5, 6]" size="default"
        :disabled="false" :background="true" layout="prev, pager, next, jumper ,->,sizes,total" :total="total"
        @current-change="getTrademark" @size-change="getTrademark" />
    </el-card>
  </div>
  <el-dialog v-model="dialogFormVisible" :title="trademarkParams.id ? '编辑品牌' : '添加品牌'">
    <!-- 弹窗内容 /admin/product/baseTrademark/save 新增 -->
    <el-form ref="formRef" :model="trademarkParams" :rules="rules" @submit.prevent>
      <!-- 品牌名称 -->
      <el-form-item label="品牌名称" label-width="76px" prop="tmName">
        <el-input placeholder="请输入品牌名称" v-model="trademarkParams.tmName"></el-input>
      </el-form-item>
      <el-form-item label="品牌Logo" label-width="76px" prop="logoUrl">
        <el-upload class="avatar-uploader" :http-request="customUpload" :show-file-list="false"
          :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
          <img v-if="trademarkParams.logoUrl" :src="trademarkParams.logoUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="confirm">确定</el-button>
      <el-button type="primary" @click="cancel">取消</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { ref, onMounted, reactive, nextTick } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import {
  reqGetTrademark,
  reqUpdateTrademark,
  reqDeleteTrademark,
} from '@/api/product/trademark' //引入品牌接口模块
import request from '@/utils/request'
import type { UploadProps } from 'element-plus'
import type {
  Records,
  TrademarkResponseData,
  TradeMark,
} from '@/api/product/trademark/type'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const pageNo = ref<number>(1)
//每页显示条数
const limit = ref<number>(3)
const total = ref<number>(0)
const trademarkList = ref<Records>([])
let trademarkParams = reactive<TradeMark>({
  id: undefined,
  tmName: '',
  logoUrl: '',
})
//获取已有品牌的接口封装函数方法:任何情况获取数据时调用
const getTrademark = async (pager = 1) => {
  pageNo.value = pager
  const result: TrademarkResponseData = await reqGetTrademark(
    pageNo.value,
    limit.value,
  )
  if (result.code === 200) {
    total.value = result.data.total
    trademarkList.value = result.data.records
  }
}
//默认获取品牌数据
onMounted(() => {
  getTrademark()
})
//弹窗是否显示
const dialogFormVisible = ref<boolean>(false)
//添加品牌
const addTrademark = () => {
  dialogFormVisible.value = true
  // 重置表单：恢复初始值 + 移除校验结果
  nextTick(() => {
    formRef.value?.resetFields()
  })
}
//编辑品牌
const updateTrademark = (row: TradeMark) => {
  dialogFormVisible.value = true
  // 先重置表单，再赋值编辑数据
  nextTick(() => {
    formRef.value?.resetFields()
    Object.assign(trademarkParams, row)
  })
}
const cancel = () => {
  dialogFormVisible.value = false
}
const formRef = ref<any>()
// 确认提交表单
const confirm = async () => {
  //全部校验成功后才能提交执行后面的语法
  await formRef.value.validate()
  let result: any = await reqUpdateTrademark(trademarkParams)
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: trademarkParams.id ? '编辑品牌成功' : '添加品牌成功',
    })
    // 再次刷新品牌列表-总列表
    dialogFormVisible.value = false
    getTrademark(trademarkParams.id ? pageNo.value : 1)
    // 清空表单数据以便下一次添加品牌:
    nextTick(() => {
      formRef.value.clearValidate(['tmName', 'logoUrl'])
    })
  } else {
    ElMessage({
      type: 'error',
      message: trademarkParams.id
        ? '编辑品牌失败'
        : result.message || '添加品牌失败',
    })
    dialogFormVisible.value = false
  }
  dialogFormVisible.value = false
}
//上传品牌logo前的校验: 约束上传的文件格式和大小
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (
    rawFile.type === 'image/jpeg' ||
    rawFile.type === 'image/png' ||
    rawFile.type === 'image/gif'
  ) {
    if (rawFile.size / 1024 / 1024 < 4) {
      return true
    } else {
      ElMessage({
        type: 'error',
        message: '上传文件大小不能超过4MB',
      })
      return false
    }
  } else {
    ElMessage({
      type: 'error',
      message: '上传图片仅支持JPG,PNG或GIF格式',
    })
    return false
  }
}
const customUpload = async (options: any) => {
  const formData = new FormData()
  formData.append('file', options.file)
  const result: any = await request.post(
    '/admin/product/fileUpload',
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  )
  if (result.code === 200) {
    trademarkParams.logoUrl = result.data
    ElMessage({ type: 'success', message: '上传成功' })
  } else {
    ElMessage({ type: 'error', message: result.message || '上传失败' })
  }
}
//图片上传成功后的回调函数
const handleAvatarSuccess: UploadProps['onSuccess'] = (
  response,
  uploadFile,
) => {
  // 已由 customUpload 处理上传成功，无需再处理
  formRef.value.clearValidate('logoUrl')
}
// 表单校验规则
const validatorTmName = (rules: any, value: any, callback: any) => {
  if (value.trim() === '') {
    callback(new Error('请输入品牌名称'))
  } else {
    if (value.trim().length >= 10) {
      callback(new Error('品牌名称不能超过10个字符'))
    }
    // 不能为数字
    if (value.trim().match(/^\d+$/)) {
      callback(new Error('品牌名称不能为数字'))
    } else {
      callback()
    }
  }
}
const validatorLogoUrl = (rules: any, value: any, callback: any) => {
  if (value) {
    callback()
  } else {
    callback(new Error('请上传品牌logo'))
  }
}
const rules = reactive({
  tmName: [{ required: true, trigger: 'blur', validator: validatorTmName }],
  logoUrl: [{ required: true, trigger: 'change', validator: validatorLogoUrl }],
})
//删除品牌按钮点击事件-提示框
const deleteTrademark = async (id: number) => {
  let result = await reqDeleteTrademark(id)
  if (result.code === 200) {
    ElMessage({
      type: 'success',
      message: '删除品牌成功',
    })
    // 再次刷新品牌列表-总列表
    getTrademark(
      trademarkList.value.length > 1 ? pageNo.value : pageNo.value - 1,
    )
  } else {
    ElMessage({
      type: 'error',
      message: result.message || '删除品牌失败',
    })
  }
}
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
