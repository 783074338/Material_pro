<template>
    <el-header class="header"><h2 class="title">盘库单</h2></el-header>
    

    <el-main class="main">
        <vxe-toolbar>
            <template #buttons>
              <vxe-button @click="addBtn">添加</vxe-button>
              
              <vxe-button @click="printEvent">打印</vxe-button>
            </template>
        </vxe-toolbar>

      <vxe-table
        border
        show-overflow
        keep-source
        ref="tableRef"
        :loading="loading"
        :data="tableData"
        :edit-config="editConfig">
        <vxe-column field="categoryName" title="物资名称" align="center" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.categoryName" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="type" title="物资类型" align="center" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.type" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="num" title="账面数量" align="center" :edit-render="{}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.num" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="status" title="状态" align="center" :edit-render="{}">
          <template #default="scope">
            <el-tag v-if="scope.row.status == '0'" size="default" type="success">已盘库</el-tag>
            <el-tag v-if="scope.row.status == '1'" size="default">未盘库</el-tag>
          </template>
        </vxe-column>
        <vxe-column title="操作" align="center" width="200">
          <template #default="{ row }">
            <template v-if="hasUpdateStatus(row)">
              <vxe-button @click="saveRowEvent(row)">保存</vxe-button>
              <vxe-button @click="removeEvent(row)" >删除</vxe-button>
            </template>
          </template>
        </vxe-column>
      </vxe-table>

      <AddGenerate ref="addRef" @reFresh="getList"></AddGenerate>
      <!-- getList -->
    </el-main>
</template>

<script setup lang="ts">
import { Search, Edit, Plus, Close, Delete } from "@element-plus/icons-vue";
import { reactive, ref } from "vue";
import { VxeUI, VxeTableInstance, VxeColumnPropTypes, VxeTablePropTypes } from 'vxe-table'
import AddGenerate from "./AddGenerate.vue";
import useInventory from "@/composables/inventory/useInventory";
import useTable from "@/composables/inventory/useTable"
import { InventoryType } from "@/api/inventory/InventoryModel";
import { deleteApi,editApi } from "@/api/inventory/index"

const { getList,listParm,sizeChange,currentChange,tableData } = useTable()

// getList
const { addBtn,addRef } = useInventory(getList);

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
  trigger: 'click', 
  mode: 'cell', 
  showStatus: true,
  beforeEditMethod ({ row }) {
    // type 为 '0' 的列禁止编辑
    if (row.status === '0') {
      return false
    }
    return true
  }
})

const loading = ref(false)

const tableRef = ref<VxeTableInstance<RowVO>>()

const insertEvent = async () => {
    const $table = tableRef.value
    if ($table) {
      const record = {}
      const { row: newRow } = await $table.insert(record)
      await $table.setEditCell(newRow, 'name')
    }
  }

  const hasUpdateStatus = (row: RowVO) => {
    const $table = tableRef.value
    if ($table) {
      return true
    }
  }

const removeEvent = async (row: InventoryType) => {
  // console.log("删除内容")
  // console.log(row)
  const $table = tableRef.value
  if ($table) {
    const type = await VxeUI.modal.confirm('您确定要删除该数据?')
    if (type === 'confirm') {
      await deleteApi(row.inventoryId)
      $table.remove(row)
    }
  }
}

  const saveRowEvent = (row: InventoryType) => {
    // console.log("修改内容")
    // console.log(row)
    loading.value = true
    // 默认异步
    setTimeout(() => {
      editApi(row)
      loading.value = false
    }, 300)
  }

  // 打印样式
  const printStyle = `
  .title {
    text-align: center;
  }
  .my-list-row {
    display: inline-block;
    width: 100%;
  }
  .my-list-col {
    float: left;
    width: 33.33%;
    height: 28px;
    line-height: 28px;
  }
  .my-top,
  .my-bottom {
    font-size: 12px;
  }
  .my-top {
    margin-bottom: 5px;
  }
  .my-bottom {
    margin-top: 30px;
    text-align: right;
  }
  `

  const printEvent = () => {
    const $grid = tableRef.value
    if ($grid) {
      $grid.print({
        sheetName: '打印出货单据',
        style: printStyle,
        beforePrintMethod ({ html }) {
          return html
        }
      })
    }
  }

  const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }
</script>

<style scoped lang="scss">
.title{
  margin: 0;
  padding: 10px 0 10px 10px;
  background-color: rgb(209, 208, 208);
  height: 100%;
}
.main{
  padding-top: 0;
}
.header{
  padding-bottom: 0;
  margin-bottom: 0;
  
}
</style>