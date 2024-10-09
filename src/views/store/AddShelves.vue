<template>
  <SysDialog 
    :title="dialog.title" 
    :width="dialog.width" 
    :height="dialog.height" 
    :visible="dialog.visible"
    @onClose="onClose" 
    @onConfirm="commit">
    <template v-slot:content>
      <el-form :model="addModel" ref="addFormRef" :rules="rules" label-width="80px" size="default">
        <el-row>
          <el-col :span="12" :offset="0">
            <el-form-item prop="storeName" label="库房名称">
              <el-input v-model="addModel.storeName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item prop="locate" label="位置">
              <el-input v-model="addModel.locate"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
            <el-form-item prop="type" label="入库类型">
              <el-radio-group v-model="addModel.storeType">
                <el-radio :label="0">正品仓</el-radio>
                <el-radio :label="1">不合格品仓</el-radio>
                <el-radio :label="2">待检仓</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12" :offset="0">
              <el-form-item prop="username" label="库管员">
                <el-select style="width: 100%"
                  v-model="addModel.storeAdmin" 
                  placeholder="请选择库管员" 
                  size="default">
                  <el-option v-for="item in userData.list" 
                  :key="item.value" 
                  :label="item.label" 
                  :value="item.value" />
                </el-select>
      
            </el-form-item>
          </el-col>
          
          <!-- <el-table :data="tableList" border stripe>
            <el-table-column label="货架名称">
              <template #default="scope">
                <el-input v-model="scope.row.shelvesName"/>
                <div>{{  scope.row.shelvesName }}</div>
              </template>
            </el-table-column>
          </el-table> -->
         
 
    <vxe-toolbar>
      <template #buttons>
        <vxe-button @click="insertEvent()">新增单行</vxe-button>

    
  
        <vxe-button @click="removeSelectRowEvent">删除选中</vxe-button>
        <vxe-button @click="getSelectionEvent">获取选中</vxe-button>
        <vxe-button @click="getInsertEvent">获取新增</vxe-button>
        <vxe-button @click="setActiveEditRow">激活第三行</vxe-button>
        <vxe-button @click="saveEvent">保存</vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      show-overflow
      keep-source
      ref="tableRef"
      max-height="400"
      :data="tableData"
      :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column field="shelvesId" title="货架编号" width="100" :edit-render="{defaultValue: 18}">
        <template #edit="{ row }">
          <vxe-input v-model="row.shelvesId"  type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="shelvesName" title="货架名称" width="100" :edit-render="{defaultValue: 18}">
        <template #edit="{ row }">
          <vxe-input v-model="row.shelvesName"  type="text"></vxe-input>
        </template>
      </vxe-column>
    </vxe-table>

         
        </el-row>
      </el-form>
    </template>
  </SysDialog>
</template>
<script setup lang="ts">
import { StoreType,ShelvesType,AddShelvesType } from "@/api/store/StoreModel";
import SysDialog from "@/components/SysDialog.vue";
import useDialog from "@/hooks/useDialog";
import { ElMessage, FormInstance } from "element-plus";
import { nextTick, reactive, ref } from "vue";
// import useUpload from "@/composables/material/useUpload";
// import useSelectCategory from "@/composables/material/useSelectCategory";
import { addApi, editApi,shelevesAdd,shelvesEdit,shelvesDelete } from "@/api/store/index";
import { EditType, Title } from "@/type/BaseEnum";
import useSelectUser from "@/composables/store/useSelectUser";
import { VxeUI, VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'
import useTable from "@/composables/store/useTable";
import { Plus } from "@element-plus/icons-vue";

//const { tableList } = useTable();
//下拉分类
const { userData, getUserList } = useSelectUser();
//表单ref属性
const addFormRef = ref<FormInstance>();
//弹框属性
const { dialog, onClose, onShow } = useDialog();

const loading = ref(false)
//显示弹框
const show = async (type: string, row?: StoreType) => {
  //获取用户库管员
  await getUserList();
  //设置弹框属性
  type == EditType.ADD
    ? (dialog.title = Title.ADD)
    : (dialog.title = Title.EDIT);
  dialog.height = 320;
  dialog.width = 680;
    //编辑，设置数据回显
    if (row) {
      nextTick(() => {
        Object.assign(addModel, row);
      });
    }
  onShow();
  //清空表单
    addFormRef.value?.resetFields();
    addModel.type = type;
};
//选择物资点击事件
// const addShelves = async () => {
//   //获取分类
//   await getCateList();
//   //获取物资信息
//   await getSelectList();
//   drawer.value = true;
// };
//const tableRef = ref<VxeTableInstance<StoreType>>()
/*
const insertEvent = async () => {
  console.log(tableList.list)
    const $table = tableRef.value
    if ($table) {
      const record = {}
      const { row: newRow } = await $table.insert(record)
      await $table.setEditCell(newRow, 'name')
    }
  }
const loading = ref(false)
const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }
  const hasEditStatus = (row: StoreType) => {
  const $table = tableRef.value
  if ($table) {
    return $table.isEditByRow(row)
  }
}

const editRowEvent = (row: StoreType) => {
  const $table = tableRef.value
  if ($table) {
    $table.setEditRow(row)
  }
}

const saveRowEvent = (row: StoreType) => {
  const $table = tableRef.value
  if ($table) {
    $table.clearEdit().then(() => {
      loading.value = true
      setTimeout(() => {
        loading.value = false
        VxeUI.modal.message({ content: '保存成功', status: 'success' })
      }, 300)
    })
  }
}

const cancelRowEvent = (row: StoreType) => {
  const $table = tableRef.value
  if ($table) {
    $table.clearEdit()
  }
}
*/
// const tableList = reactive({
//         shelvesName: '',
//         shelvesId:null
//     })
//暴露出去
defineExpose({
  show,
});
//表单绑定的对象
const addModel = reactive<StoreType>({
  storeId: 1,
  storeName: "",
  locate: "",
  storeType: '',
  storeAdmin: "",
  username:"",
  type: "",
  shelvesList:[]
});
//表单验证规则
const rules = reactive({
  // categoryId: [
  //   {
  //     required: true,
  //     trigger: "blur",
  //     message: "请选择物资分类",
  //   },
  // ],
  // infoName: [
  //   {
  //     required: true,
  //     trigger: "blur",
  //     message: "请填写物资名称",
  //   },
  // ],
  // image: [
  //   {
  //     required: true,
  //     trigger: "blur",
  //     message: "请上传物资图片",
  //   },
  // ],
  // specs: [
  //   {
  //     required: true,
  //     trigger: "blur",
  //     message: "请填写物资规格",
  //   },
  // ],
  // unit: [
  //   {
  //     required: true,
  //     trigger: "blur",
  //     message: "请填写物资单位",
  //   },
  // ],
});
//注册事件
const emits = defineEmits(['reFresh'])

//const tableData = ref<ShelvesType[]>([])

//const tableRef = ref<VxeTableInstance<ShelvesType>>()
//表单提交
const commit = () => {

  loading.value = true
    let res = null;
    
    const $table = tableRef.value
    if ($table) {
      const insertRecords = $table.getInsertRecords()
      const updateRecords = $table.getUpdateRecords()
      const removeRecords = $table.getRemoveRecords()

      if(insertRecords && insertRecords.length >0) {
        addModel.shelvesList = insertRecords
        //addModel.shelvesList = insertRecords;
        //addModel.infos = addTableData.list as any;
        //for(let i =0;i<insertRecords.length;i++)
        //{
        //  addModel.shelvesList[i] = insertRecords[i];
        //}
          
        //   addFormRef.value?.validate(async (valid) => {
        //   if (valid) {
        //     let res = null;
        //     if (addModel.type == EditType.ADD) {
        //       res = await addApi(addModel);
        //     } else {
        //       res = await editApi(addModel)
        //     }
        //     if (res && res.code == 200) {
        //       ElMessage.success(res.msg);
        //       emits('reFresh')
        //       onClose();
        //     }
        //   }
        // });
      }
    }
  addFormRef.value?.validate(async (valid) => {
    if (valid) {
      let res = null;
      if (addModel.type == EditType.ADD) {
        res = await addApi(addModel);
      } else {
        console.log("addModel:")
        console.log(addModel)
        res = await editApi(addModel)
      }
      if (res && res.code == 200) {
        ElMessage.success(res.msg);
        emits('reFresh')
        onClose();
      }
    }
  });
};


    //下拉分类
    /*
    const { categoryData, getCateList } = useSelectCategory();
  
  const formatCategory = (row: MaterialType) => {
    const item = categoryData.list.find(item => item.value === row.categoryId)
    return item ? item.label : row.categoryId
  }

*/


  
  //const loading = ref(false)

 // const tableData = ref<ShelvesType[]>([])

//  const formatDate: VxeColumnPropTypes.Formatter<RowVO> = ({ cellValue }) => {
//    return XEUtils.toDateString(cellValue, 'yyyy-MM-dd HH:mm:ss')
//  }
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
}

//加入的数据
//const addTableData = reactive<AddInfoType>({
//        list:[]
//    })


const tableRef = ref<VxeTableInstance<ShelvesType>>()

//const tableData = ref<ShelvesType[]>([])
const tableData = reactive<AddShelvesType>({
  list:[]
})

/*
  { id: 10001, name: 'Test1', nickname: 'T1', role: 'Develop', sex: '0', sex2: ['0'], num1: 40, age: 28, address: 'Shenzhen', date12: '', date13: '' },
  { id: 10002, name: 'Test2', nickname: 'T2', role: 'Designer', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: 'Guangzhou', date12: '', date13: '2020-08-20' },
  { id: 10003, name: 'Test3', nickname: 'T3', role: 'Test', sex: '0', sex2: ['1'], num1: 200, age: 32, address: 'Shanghai', date12: '2020-09-10', date13: '' },
  { id: 10004, name: 'Test4', nickname: 'T4', role: 'Designer', sex: '1', sex2: ['1'], num1: 30, age: 23, address: 'Shenzhen', date12: '', date13: '2020-12-04' }
])
*/

const sexList = ref([
  { label: '', value: '' },
  { label: '男', value: '1' },
  { label: '女', value: '0' }
])

const formatSex = (value: string) => {
  if (value === '1') {
    return '男'
  }
  if (value === '0') {
    return '女'
  }
  return ''
}


const insertEvent = async (row?: ShelvesType) => {
  const $table = tableRef.value
  if ($table) {
    const record = {
      sex: '1',
      date12: '2021-01-01'
    }
    const { row: newRow } = await $table.insertAt(record, row)
    await $table.setEditCell(newRow, 'name')
  }
}


const insertsEvent = async () => {
  const $table = tableRef.value
  if ($table) {
    const records = [
      
      {
        shelvesId: 1,
        shelvesName: ''
      }
    ]
    
    const { row: newRow } = await $table.insertAt(records, -1)
    await $table.setEditCell(newRow, 'name')
  }
}

const setActiveEditRow = () => {
  const $table = tableRef.value
  if ($table) {
    $table.setEditCell(tableData.list[2], 'name')
  }
}

const removeSelectRowEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.removeCheckboxRow()
  }
}

const getInsertEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const insertRecords = $table.getInsertRecords()
    VxeUI.modal.alert(`新增：${insertRecords.length}`)
  }
}

const getSelectionEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const selectRecords = $table.getCheckboxRecords()
    VxeUI.modal.alert(`选中：${selectRecords.length}`)
  }
}

const saveEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
    VxeUI.modal.alert(`insertRecords=${insertRecords.length} removeRecords=${removeRecords.length} updateRecords=${updateRecords.length}`)
  }
}



</script>
<style scoped></style>