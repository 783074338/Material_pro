<template>
    <el-main>
        <vxe-toolbar>
            <template #buttons>
              <vxe-button @click="insertEvent()">新增</vxe-button>
              <vxe-button @click="saveEvent">保存</vxe-button>
            </template>
        </vxe-toolbar>

        <vxe-table
        border
        show-overflow
        keep-source
        ref="tableRef"
        :loading="loading"
        :data="tableData"
        :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
        <vxe-column type="checkbox" width="60"></vxe-column>
        <vxe-column type="seq" width="60"></vxe-column>
        <vxe-column field="name" title="Nam2e" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.na2me" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="sex" title="Sex" :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.sex" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="address" title="Address" :edit-render="{}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.address" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column title="操作" width="200">
          <template #default="{ row }">
            <template v-if="hasUpdateStatus(row)">
              <vxe-button @click="saveUpdateEvent(row)" :loading="row.loading">局部保存</vxe-button>
            </template>
          </template>
        </vxe-column>
      </vxe-table>
    </el-main>
</template>

<script setup lang="ts">
import { Search, Edit, Plus, Close, Delete } from "@element-plus/icons-vue";
import { ref } from "vue";
import { VxeUI, VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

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
const loading = ref(false)
const tableData = ref<RowVO[]>([
    { id: 10001, name: 'Test1', nickname: 'T1', role: 'Develop', sex: '0', sex2: ['0'], num1: 40, age: 28, address: 'Shenzhen', date12: '', date13: '', loading: false },
    { id: 10002, name: 'Test2', nickname: 'T2', role: 'Designer', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: 'Guangzhou', date12: '', date13: '2020-08-20', loading: false },
    { id: 10003, name: 'Test3', nickname: 'T3', role: 'Test', sex: '0', sex2: ['1'], num1: 200, age: 32, address: 'Shanghai', date12: '2020-09-10', date13: '', loading: false },
    { id: 10004, name: 'Test4', nickname: 'T4', role: 'Designer', sex: '1', sex2: ['1'], num1: 30, age: 23, address: 'Shenzhen', date12: '', date13: '2020-12-04', loading: false }
  ])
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
      return $table.isUpdateByRow(row)
    }
  }
  const saveUpdateEvent = (row: RowVO) => {
    const $table = tableRef.value
    if ($table) {
      if ($table.isUpdateByRow(row)) {
        row.loading = true
        // 模拟异步
        setTimeout(() => {
          row.loading = false
          // 保存完成后将行恢复到初始状态
          $table.reloadRow(row, {})
          VxeUI.modal.message({ content: '保存成功！', status: 'success' })
        }, 300)
      } else {
        VxeUI.modal.message({ content: '数据未改动！', status: 'info' })
      }
    }
  }
  const saveEvent = () => {
    loading.value = true
    // 默认异步
    setTimeout(() => {
      loading.value = false
      // 保存完成后重新刷新数据
      tableData.value = [
        { id: 10001, name: 'Test1', nickname: 'T1', role: 'Develop', sex: '0', sex2: ['0'], num1: 40, age: 28, address: 'Shenzhen', date12: '', date13: '', loading: false },
        { id: 10002, name: 'Test2', nickname: 'T2', role: 'Designer', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: 'Guangzhou', date12: '', date13: '2020-08-20', loading: false },
        { id: 10003, name: 'Test3', nickname: 'T3', role: 'Test', sex: '0', sex2: ['1'], num1: 200, age: 32, address: 'Shanghai', date12: '2020-09-10', date13: '', loading: false },
        { id: 10004, name: 'Test4', nickname: 'T4', role: 'Designer', sex: '1', sex2: ['1'], num1: 30, age: 23, address: 'Shenzhen', date12: '', date13: '2020-12-04', loading: false }
      ]
    }, 300)
  }
  const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }
</script>

<style scoped>

</style>