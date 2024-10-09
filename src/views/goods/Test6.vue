<template>
    <div>
      <vxe-button @click="insertEvent()">新增</vxe-button>
  
      <vxe-table
        border
        show-overflow
        ref="tableRef"
        height="300"
        :data="tableData"
        @cell-dblclick="cellDblclickEvent">
    
        <vxe-column field="infoName" title="物资名称"></vxe-column>
        <vxe-column field="specs" title="规格"></vxe-column>
        <vxe-column field="unit" title="单位" show-overflow></vxe-column>
        <vxe-column title="操作" width="100" show-overflow>
          <template #default="{ row }">
            <vxe-button mode="text" icon="vxe-icon-edit" @click="editEvent(row)"></vxe-button>
            <vxe-button mode="text" icon="vxe-icon-delete" @click="removeEvent(row)"></vxe-button>
          </template>
        </vxe-column>
      </vxe-table>
  
      <vxe-modal
        v-model="showEdit"
        :title="selectRow ? '编辑&保存' : '新增&保存'"
        width="800"
        min-width="600"
        min-height="300"
        :loading="submitLoading"
        show-zoom
        resize
        destroy-on-close>
        <template #default>
          <vxe-form :data="formData" title-align="right" title-width="100" @submit="submitEvent">
            <vxe-form-item title="Basic information" title-align="left" :title-width="200" :span="24" :title-prefix="{ icon: 'vxe-icon-comment', content: '提示信息' }"></vxe-form-item>
            <vxe-form-item field="infoName" title="物资名称" :span="12" :item-render="{}">
              <template #default="{ data }">
                <vxe-input v-model="data.infoName" placeholder="请输入名称"></vxe-input>
              </template>
            </vxe-form-item>
            <vxe-form-item field="specs" title="物资规格" :span="12" :item-render="{}">
              <template #default="{ data }">
                <vxe-input v-model="data.specs" placeholder="请输入名称"></vxe-input>
              </template>
            </vxe-form-item>
            <vxe-form-item field="unit" title="单位" :span="12" :item-render="{}">
              <template #default="{ data }">
                <vxe-input v-model="data.unit" placeholder="请输入单位"></vxe-input>
              </template>
            </vxe-form-item>

            <vxe-form-item field="categoryId" title="物资分类" :span="12" :item-render="{}">
              <template #default="{ data }">
                <vxe-select v-model="data.categoryId" transfer>
                  <vxe-option v-for="item in categoryData.list"
                   :key="item.value" 
                   :value="item.value" 
                   :label="item.label"></vxe-option>
                </vxe-select>
              </template>
            </vxe-form-item>
            <vxe-form-item align="center" title-align="left" :span="24">
              <template #default>
                <vxe-button type="reset">重置</vxe-button>
                <vxe-button type="submit" status="primary">提交</vxe-button>
              </template>
            </vxe-form-item>
          </vxe-form>
        </template>
      </vxe-modal>
    </div>
  </template>
  
  <script lang="ts" setup>
  //import { reactive, ref } from 'vue'
  import { nextTick, onMounted, reactive, ref } from "vue"
  import { MaterialType } from "@/api/material/MaterialModel"
  import { getListApi } from "@/api/material"
  import { MaterialParm } from "@/api/material/MaterialModel"
  import useSelectCategory from "@/composables/material/useSelectCategory"
  import { VxeTableInstance, VxeColumnPropTypes, VxeTableEvents } from 'vxe-table'
  import { VxeUI, VxeFormPropTypes, VxeFormItemPropTypes } from 'vxe-pc-ui'
  import { addApi,editApi } from "@/api/material/index";
  
    //下拉分类
    const { categoryData, getCateList } = useSelectCategory();

  interface RowVO {
    id: number
    name: string
    nickname: string
    role: string
    sex: string
    sex2: string[]
    num: number
    num1: number
    age: number
    flag1: boolean
    address: string
    date12: string
    date13: string
    date3: string
    checkedList: any[]
  }
  
  const tableRef = ref<VxeTableInstance<MaterialType>>()
  
  const formData = reactive<MaterialType>({
    infoId: "",
  categoryId: "",
  infoName: "",
  image: "",
  specs: "",
  unit: "",
  infoDesc: "",
  type: "",
  })
  
  const submitLoading = ref(false)
  const showEdit = ref(false)
  const selectRow = ref<RowVO | null>()
  const tableData = ref<RowVO[]>([])
  
  const sexList = ref([
    { label: '女', value: '0' },
    { label: '男', value: '1' }
  ])
  
  const formRules = reactive<VxeFormPropTypes.Rules>({
    name: [
      { required: true, message: '请输入名称' },
      { min: 3, max: 5, message: '长度在 3 到 5 个字符' }
    ],
    nickname: [
      { required: true, message: '请输入昵称' }
    ],
    sex: [
      { required: true, message: '请选择性别' }
    ]
  })
  
  const formatterSex: VxeColumnPropTypes.Formatter<RowVO> = ({ cellValue }) => {
    const item = sexList.value.find(item => item.value === cellValue)
    return item ? item.label : ''
  }
  
  const visibleMethod: VxeFormItemPropTypes.VisibleMethod = ({ data }) => {
    return data.flag1 === 'Y'
  }
  
  const insertEvent = () => {

    Object.assign(formData, {
      name: '',
      nickname: '',
      role: '',
      sex: '',
      age: 0,
      num: 0,
      checkedList: [],
      flag1: false,
      date3: '',
      address: ''
    })

    selectRow.value = null
    showEdit.value = true
  }
  
  const editEvent = (row: RowVO) => {
    Object.assign(formData, row)
    selectRow.value = row
    showEdit.value = true
  }
  
  const cellDblclickEvent: VxeTableEvents.CellDblclick<RowVO> = ({ row }) => {
    editEvent(row)
  }
  
  const removeEvent = async (row: RowVO) => {
    const type = await VxeUI.modal.confirm('您确定要删除该数据?')
    if (type === 'confirm') {
      const $table = tableRef.value
      if ($table) {
        $table.remove(row)
      }
    }
  }
  
  const submitEvent = async () => {
    submitLoading.value = true

    let res = null;
    const $table = tableRef.value
    //如果表中有数据
    if ($table) {
        submitLoading.value = false
        showEdit.value = false
        if (selectRow.value) {
          //更新
          res = await editApi(formData)
          if(res && res.code == 200) {
            VxeUI.modal.message({ content: '更新成功', status: 'success' })
            Object.assign(selectRow.value, formData)
          } else {
            VxeUI.modal.message({ content: '更新不成功', status: 'success' })
          }

        } else {
          //新增
          res = await addApi(formData)
          if (res && res.code == 200) {
            VxeUI.modal.message({ content: '新增成功', status: 'success' })
            $table.insert({ ...formData })
          } else {
            VxeUI.modal.message({ content: '新增不成功', status: 'success' })
          }
       
          
        }
    }
  }



/**
    setTimeout(() => {
      const $table = tableRef.value
      if ($table) {
        submitLoading.value = false
        showEdit.value = false
        if (selectRow.value) {
          VxeUI.modal.message({ content: '保存成功', status: 'success' })
          Object.assign(selectRow.value, formData)
        } else {
          VxeUI.modal.message({ content: '新增成功', status: 'success' })
          $table.insert({ ...formData })
        }
      }
    }, 500)
  **/
  
 //列表查询参数
 const listParm = reactive<MaterialParm>({
        currentPage:1,
        pageSize:10,
        infoName:'',
        total:0
    })
    //列表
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

  

  </script>
  