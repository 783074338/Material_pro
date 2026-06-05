<template>
    <el-header class="header"><h2 class="title">盘库审核</h2></el-header>
    <el-main class="main">
      <div id="pass">
        <!-- <el-button type="primary" size="large">审核通过</el-button> -->
      </div>
      
      <vxe-table
        border
        show-overflow
        keep-source
        ref="tableRef"
        :loading="loading"
        :data="applyData"
        :edit-config="editConfig"
        @edit-activated="editActivatedEvent">
        <!-- <vxe-column type="checkbox" width="60"></vxe-column> -->
        <vxe-column field="categoryName" title="物资名称" align="center" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.categoryName" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="type" title="物资类型" align="center" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.type" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="num" title="账面数量" align="center" :edit-render="{}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.num" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="inventoryNum" title="盘点数量" align="center" :edit-render="{}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.num" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="status" title="状态" align="center" :edit-render="{}">
          <template #default="scope">
            <el-tag v-if="scope.row.status == '0'" size="default" type="success">已盘库</el-tag>
            <el-tag v-if="scope.row.status == '1'" size="default">未盘库</el-tag>
            <el-tag v-if="scope.row.status == '2'" size="default" type="success">已审核</el-tag>
          </template>
        </vxe-column>
        <vxe-column title="操作" align="center" width="200">
          <template #default="{ row }">
            <template v-if="hasUpdateStatus(row)">
              <vxe-button @click="saveRowEvent(row)">审核通过</vxe-button>
              <!-- <vxe-button @click="editRowEvent(row)">编辑</vxe-button> -->
            </template>
          </template>
        </vxe-column>
      </vxe-table>
    </el-main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { VxeUI, VxeTableInstance, VxeColumnPropTypes, VxeTablePropTypes,VxeTableEvents } from 'vxe-table'
import useTable from "@/composables/inventory/useTable"
import { InventoryType,InventoryApplyType } from "@/api/inventory/InventoryModel";
import { intoApplyApi,statusEditApi,sendApplyApi } from "@/api/inventory/index"

const { getList,listParm,sizeChange,currentChange,tableData,applyData } = useTable()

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

  const editConfig = reactive<VxeTablePropTypes.EditConfig<RowVO>>({
  trigger: 'manual', 
  mode: 'row', 
  showStatus: true,
})

const loading = ref(false)

const tableRef = ref<VxeTableInstance<RowVO>>()


// const tableData = ref<RowVO[]>([
//     { id: 10001, name: 'Test1', nickname: 'T1', role: 'Develop', sex: '0', sex2: ['0'], num1: 40, age: 28, address: 'Shenzhen', date12: '', date13: '', loading: false },
//     { id: 10002, name: 'Test2', nickname: 'T2', role: 'Designer', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: 'Guangzhou', date12: '', date13: '2020-08-20', loading: false },
//     { id: 10003, name: 'Test3', nickname: 'T3', role: 'Test', sex: '0', sex2: ['1'], num1: 200, age: 32, address: 'Shanghai', date12: '2020-09-10', date13: '', loading: false },
//     { id: 10004, name: 'Test4', nickname: 'T4', role: 'Designer', sex: '1', sex2: ['1'], num1: 30, age: 23, address: 'Shenzhen', date12: '', date13: '2020-12-04', loading: false }
//   ])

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
  const $table = tableRef.value
  if(row.status=='0'||row.status=='1'){
      if(row.inventoryNum>row.num){
      console.log('审核数据')
      console.log(row)
      statusEditApi(row)
      intoApplyApi(row)
      }else if(row.inventoryNum==row.num){
        statusEditApi(row)
      }else if(row.inventoryNum<row.num){
        console.log('审核数据')
        console.log(row)
        statusEditApi(row)
        sendApplyApi(row)
      }
  }else if(row.status=="2"){
    alert("不可重复审核")
  }
  location.reload()

  // if ($table) {
  //   $table.clearEdit().then(() => {
  //     loading.value = true
  //     setTimeout(() => {
  //       loading.value = false
  //       VxeUI.modal.message({ content: `保存成功！name=${row.name}`, status: 'success' })
  //     }, 300)
  //   })
  // }
}

const editRowEvent = async (row: RowVO) => {
  const $table = tableRef.value
  if ($table) {
    await $table.setEditRow(row)
  }
}

const disabledName = ref(false)
const disabledSex = ref(false)
const disabledAge = ref(false)

const editActivatedEvent: VxeTableEvents.EditActivated<RowVO> = ({ row }) => {
  // name 为 'x' 开头的列禁止编辑
  disabledName.value = (row.name || '').indexOf('x') === 0
  // age 小于 27 的列禁止编辑
  disabledAge.value = row.age < 27
  // sex 值编辑为 1 的列禁止编辑
  disabledSex.value = row.sex === 'Women'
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
#pass{
  padding-bottom: 10px;
}
</style>