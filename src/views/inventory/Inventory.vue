<template>
  <el-header class="header"><h2 class="title">盘库</h2></el-header>
  <el-main class="main">
    <div id="commit"><el-button type="primary" size="large" @click="submitBtn">提交审核</el-button></div>
    
    <vxe-table
      border
      show-overflow
      keep-source
      ref="tableRef"
      :loading="loading"
      :data="tableData"
      :edit-config="editConfig"
      @edit-activated="editActivatedEvent">
      <vxe-column type="checkbox" width="60" align="center"></vxe-column>
      <vxe-column field="categoryName" title="物资名称" align="center" :edit-render="{autofocus: '.myinput'}">
        <template #edit="scope">
          <vxe-input type="text" class="myinput" v-model="scope.row.categoryName" :disabled="disabledCategoryName" @input="updateRowStatus(scope)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="type" title="物资类型" align="center" :edit-render="{autofocus: '.myinput'}">
        <template #edit="scope">
          <vxe-input type="text" class="myinput" v-model="scope.row.type" :disabled="disabledType" @input="updateRowStatus(scope)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="num" title="账面数量" align="center" :edit-render="{}">
        <template #edit="scope">
          <vxe-input type="text" v-model="scope.row.num" :disabled="disabledNum" @input="updateRowStatus(scope)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="inventoryNum" title="盘点数量" align="center" :edit-render="{}">
        <template #edit="scope">
          <vxe-input type="text" v-model="scope.row.inventoryNum" @input="updateRowStatus(scope)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="status" title="状态" align="center" :edit-render="{}">
          <template #default="scope">
            <el-tag v-if="scope.row.status == '0'" size="default" type="success">已盘库</el-tag>
            <el-tag v-if="scope.row.status == '1'" size="default">未盘库</el-tag>
            <el-tag v-if="scope.row.status == '2'" size="default">已审核</el-tag>
          </template>
        </vxe-column>
      <vxe-column title="操作" width="200" align="center">
        <template #default="{ row }">
          <template v-if="hasUpdateStatus(row)">
            <vxe-button @click="saveRowEvent(row)">保存</vxe-button>
            <vxe-button @click="editRowEvent(row)">编辑</vxe-button>
          </template>
        </template>
      </vxe-column>
    </vxe-table>
  </el-main>
</template>

<script setup lang="ts">
//这处修改是为了测试，张志刚 20241012

import { Search, Edit, Plus, Close, Delete } from "@element-plus/icons-vue";
import { reactive, ref } from "vue";
import { VxeUI, VxeTableInstance, VxeColumnPropTypes, VxeTablePropTypes,VxeTableEvents } from 'vxe-table'
import useTable from "@/composables/inventory/useTable"
import { InventoryType } from "@/api/inventory/InventoryModel";
import { editApi,inventoryApplyApi } from "@/api/inventory/index"

const { getList,listParm,sizeChange,currentChange,tableData } = useTable()

interface RowVO {
    id: number
    name: string
    nickname: string
    role: string
    sex: string
    sex2: string[]
    num1: number
    age: number
    address: string
    date12: string
    date13: string
    loading: boolean
  }

  const editConfig = reactive<VxeTablePropTypes.EditConfig<InventoryType>>({
  trigger: 'manual', 
  mode: 'row', 
  showStatus: true,

})

const loading = ref(false)

const tableRef = ref<VxeTableInstance<RowVO>>()

  const submitBtn = () =>{
        const $table = tableRef.value
        let selectRecords:any[]
        if ($table) {
          selectRecords = $table.getCheckboxRecords()
          console.log(selectRecords)
          let res = null;
          res = inventoryApplyApi(selectRecords)
          }
        setTimeout(() => {
          location.reload()
        },3000)
  }


  const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }

  const hasUpdateStatus = (row: RowVO) => {
    const $table = tableRef.value
    if ($table) {
      return true
    }
  }

  const saveRowEvent = (row: InventoryType) => {
    console.log("修改内容")
    console.log(row)
    loading.value = true
    if(row.inventoryNum!=0){
      // 默认异步
      setTimeout(() => {
        editApi(row)
        row.status='0'
        loading.value = false
        location.reload()
      }, 300)
    }else{
      alert('盘点数量不可为0')
      loading.value = false
    }
    

  }

const editRowEvent = async (row: RowVO) => {
  const $table = tableRef.value
  if ($table) {
    await $table.setEditRow(row)
  }
}

const disabledCategoryName = ref(true)
const disabledType = ref(true)
const disabledNum = ref(true)

const editActivatedEvent: VxeTableEvents.EditActivated<InventoryType> = ({ row }) => {
  // name 为 'x' 开头的列禁止编辑
  
  // age 小于 27 的列禁止编辑
  // disabledAge.value = row.age < 27
  // sex 值编辑为 1 的列禁止编辑
  // disabledSex.value = row.sex === 'Women'
}

</script>

<style scoped>
.title{
  margin: 0;
  padding: 10px 0 10px 10px;
  background-color: rgb(209, 208, 208);
  height: 100%;
}
.main{
  padding-top: 10px;
}
.header{
  padding-bottom: 20px;
  margin-bottom: 0;
  
}
#commit{
  padding-bottom: 10px;
}
</style>