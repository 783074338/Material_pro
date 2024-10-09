<template>
    <div>
      <p>
        <vxe-button @click="insertEvent">新增</vxe-button>
        <vxe-button @click="removeSelectRowEvent">删除选中</vxe-button>
        <vxe-button @click="getInsertEvent">获取新增</vxe-button>
        <vxe-button @click="getRemoveEvent">获取删除</vxe-button>
        <vxe-button @click="getUpdateEvent">获取修改</vxe-button>
        <vxe-button @click="saveEvent">保存</vxe-button>
      </p>
  
      <vxe-table
        border
        show-overflow
        keep-source
        ref="tableRef"
        :loading="loading"
        :data="tableData"
        :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
        <vxe-column type="checkbox" width="60"></vxe-column>
        
        <vxe-column field="infoName" title="物资名称"  :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput" v-model="scope.row.infoName" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="categoryId" title="物资分类"  :edit-render="{}">
          <template #default="scope">
            <span>{{ formatCategory(scope.row) }}</span>
          </template>
          <template #edit="scope">
          <vxe-select v-model="scope.row.categoryId" clearable transfer @input="updateRowStatus(scope)">
            <vxe-option v-for="item in categoryData.list" :key="item.value" :value="item.value" :label="item.label" ></vxe-option>
          </vxe-select>
        </template>

        </vxe-column>

        <vxe-column field="specs" title="物资规格"  :edit-render="{autofocus: '.myinput'}">
          <template #edit="scope">
            <vxe-input type="text" class="myinput"  v-model="scope.row.specs" @input="updateRowStatus(scope)"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="unit" title="单位"  :edit-render="{}">
          <template #edit="scope">
            <vxe-input type="text" v-model="scope.row.unit" @input="updateRowStatus(scope)"></vxe-input>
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

      <vxe-pager
      v-model:currentPage="listParm.currentPage"
      v-model:pageSize="listParm.pageSize"
      :total="listParm.total"
      @page-change="pageChange">
    </vxe-pager>

    </div>
  </template>
  
  <script lang="ts" setup>
  import { ref,onMounted,reactive } from 'vue'
  import { VxeUI, VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'
  import XEUtils from 'xe-utils'
  import { MaterialType } from "@/api/material/MaterialModel"
  import { getListApi } from "@/api/material"
  import { MaterialParm } from "@/api/material/MaterialModel"
  import useSelectCategory from "@/composables/material/useSelectCategory"
  import { addApi,editApi } from "@/api/material/index"
  import { VxePagerEvents } from 'vxe-pc-ui'
  import { deleteApi } from "@/api/material"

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

     //下拉分类
     const { categoryData, getCateList } = useSelectCategory();
  
  const formatCategory = (row: MaterialType) => {
    const item = categoryData.list.find(item => item.value === row.categoryId)
    return item ? item.label : row.categoryId
  }



  const tableRef = ref<VxeTableInstance<MaterialType>>()
  
  const loading = ref(false)

  const tableData = ref<MaterialType[]>([])
  /*
  const tableData = ref<RowVO[]>([
    { id: 10001, name: 'Test1', nickname: 'T1', role: 'Develop', sex: '0', sex2: ['0'], num1: 40, age: 28, address: 'Shenzhen', date12: '', date13: '', loading: false },
    { id: 10002, name: 'Test2', nickname: 'T2', role: 'Designer', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: 'Guangzhou', date12: '', date13: '2020-08-20', loading: false },
    { id: 10003, name: 'Test3', nickname: 'T3', role: 'Test', sex: '0', sex2: ['1'], num1: 200, age: 32, address: 'Shanghai', date12: '2020-09-10', date13: '', loading: false },
    { id: 10004, name: 'Test4', nickname: 'T4', role: 'Designer', sex: '1', sex2: ['1'], num1: 30, age: 23, address: 'Shenzhen', date12: '', date13: '2020-12-04', loading: false }
  ])
   */
  const formatDate: VxeColumnPropTypes.Formatter<RowVO> = ({ cellValue }) => {
    return XEUtils.toDateString(cellValue, 'yyyy-MM-dd HH:mm:ss')
  }
  
  const insertEvent = async () => {
    const $table = tableRef.value
    if ($table) {
      const record = {}
      const { row: newRow } = await $table.insert(record)
      await $table.setEditCell(newRow, 'infoName')
    }
  }
  
  const removeSelectRowEvent = () => {
    const $table = tableRef.value
    if ($table) {
      $table.removeCheckboxRow()
    }
  }
  
  const hasUpdateStatus = (row: MaterialType) => {
    const $table = tableRef.value
    if ($table) {
      return $table.isUpdateByRow(row)
    }
  }
  
  const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }
  
  const saveUpdateEvent = (row: MaterialType) => {
    const $table = tableRef.value
    if ($table) {
      if ($table.isUpdateByRow(row)) {
        //row.loading = true
        // 模拟异步
        setTimeout(() => {
          //row.loading = false
          // 保存完成后将行恢复到初始状态
          $table.reloadRow(row, {})
          VxeUI.modal.message({ content: '保存成功！', status: 'success' })
        }, 300)
      } else {
        VxeUI.modal.message({ content: '数据未改动！', status: 'info' })
      }
    }
  }
  
  const saveEvent = async () => {
    loading.value = true
    let res = null;
    
    const $table = tableRef.value
    if ($table) {
      const insertRecords = $table.getInsertRecords()
      const updateRecords = $table.getUpdateRecords()
      const removeRecords = $table.getRemoveRecords()

      if(insertRecords && insertRecords.length >0) {
        //这个版本新增时，仅插入第一行
        res = await addApi((<MaterialType>insertRecords[0]))
          if (res && res.code == 200) {
            VxeUI.modal.message({ content: '新增成功', status: 'success' })
            //$table.insert({ ...formData })
            loading.value = false
          } else {
            VxeUI.modal.message({ content: '新增不成功', status: 'success' })
            loading.value = false
          }

      } else if( updateRecords && updateRecords.length >0 ) {
        //这个版本的更新，仅更新第一行
        res = await editApi(<MaterialType>updateRecords[0])
          if (res && res.code == 200) {
            VxeUI.modal.message({ content: '更新成功', status: 'success' })
            //$table.insert({ ...formData })
            loading.value = false
          } else {
            VxeUI.modal.message({ content: '更新不成功', status: 'success' })
            loading.value = false
          }
      } else if( removeRecords && removeRecords.length >0) {
        res = await deleteApi((<MaterialType>removeRecords[0]).infoId)
          if (res && res.code == 200) {
            VxeUI.modal.message({ content: '删除成功', status: 'success' })
            //$table.insert({ ...formData })
            getList()
            loading.value = false
          } else {
            VxeUI.modal.message({ content: '删除不成功', status: 'success' })
            loading.value = false
          }
      }



      //VxeUI.modal.alert(`新增：${insertRecords.length}`)
    }

    /*/ 默认异步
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

    */
  }

  //const categoryData = reactive<SelectTypeList>({
  //      list:[]
  //  })


 
/*
   
  const updateRoleList = () => {
  const $table = tableRef.value
  if ($table) {
    // 获取表格中的全量数据
    const { fullData } = $table.getTableData()
    categoryData1.value.forEach(item => {
      if (item.value) {
        // 如果当前选项已经被选过，则禁用
        item.disabled = fullData.some(row => row.role === item.value)
      }
    })
  }
}

const roleChangeEvent = () => {
  updateRoleList()
}
 
*/
  
  const getInsertEvent = () => {
    const $table = tableRef.value
    if ($table) {
      const insertRecords = $table.getInsertRecords()
      VxeUI.modal.alert(`新增：${insertRecords.length}`)
    }
  }
  
  const getRemoveEvent = () => {
    const $table = tableRef.value
    if ($table) {
      const removeRecords = $table.getRemoveRecords()
      VxeUI.modal.alert(`删除：${removeRecords.length}`)
    }
  }
  
  const getUpdateEvent = () => {
    const $table = tableRef.value
    if ($table) {
      const updateRecords = $table.getUpdateRecords()
      VxeUI.modal.alert(`更新：${updateRecords.length}`)
    }
  }

   //列表查询参数
 const listParm = reactive<MaterialParm>({
        currentPage:1,
        pageSize:10,
        infoName:'',
        total:0
    })

  const getList = async()=>{
        let res = await getListApi(listParm)
        if(res && res.code == 200){
            //设置表格数据
            //tableList.list = res.data.records;
            tableData.value = res.data.records;
            //设置分页总条数
            listParm.total = res.data.total;
        }
    }


    onMounted(()=>{
        getList()

        getCateList();
    //   nextTick(()=>{
     //       tableHeight.value = window.innerHeight - 230
     //   })
    })

// 前端分页
const handlePageData = () => {
  loading.value = true
  //setTimeout(() => {
  //const { pageSize, currentPage } = listParm
  //listParm.total = AllList.length
  //tableData.value = AllList.slice((currentPage - 1) * pageSize, currentPage * pageSize)


    getList()

    loading.value = false
 // }, 100)
}

const pageChange: VxePagerEvents.PageChange = ({ pageSize, currentPage }) => {
  listParm.currentPage = currentPage
  listParm.pageSize = pageSize
  handlePageData()
}


  </script>