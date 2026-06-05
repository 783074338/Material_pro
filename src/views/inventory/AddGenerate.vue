<template>
  <SysDialog 
    :title="dialog.title" 
    :width="dialog.width" 
    :height="dialog.height" 
    :visible="dialog.visible"
    @onClose="onClose" 
    @onConfirm="commit">
        <template v-slot:content>
            <vxe-table
                border
                show-overflow
                keep-source
                ref="tableRef"
                :loading="loading"
                :data="tableData"
                :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
                <vxe-column type="checkbox" width="60"></vxe-column>
                <vxe-column field="infoName" title="物资名称" :edit-render="{autofocus: '.myinput'}">
                  <template #edit="scope">
                    <vxe-input type="text" class="myinput" v-model="scope.row.infoName" @input="updateRowStatus(scope)"></vxe-input>
                  </template>
                </vxe-column>
                <vxe-column field="categoryName" title="物资类型" :edit-render="{autofocus: '.myinput'}">
                  <template #edit="scope">
                    <vxe-input type="text" class="myinput" v-model="scope.row.categoryName" @input="updateRowStatus(scope)"></vxe-input>
                  </template>
                </vxe-column>
                <vxe-column field="store" title="库存数量" :edit-render="{}">
                  <template #edit="scope">
                    <vxe-input type="text" v-model="scope.row.store" @input="updateRowStatus(scope)"></vxe-input>
                  </template>
                </vxe-column>
          </vxe-table>
        </template>
    </SysDialog>
</template>

<script setup lang="ts">
import SysDialog from "@/components/SysDialog.vue";
import { MaterialType } from "@/api/material/MaterialModel"
import { InventoryType } from "@/api/inventory/InventoryModel"
import { VxeUI, VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'
import { ElMessage, FormInstance } from "element-plus";
import useDialog from "@/hooks/useDialog";
import { nextTick, reactive, ref } from "vue";
import { EditType, Title } from "@/type/BaseEnum";
import useTable from "@/composables/inventory/useMaterialTable"
import { addApi } from "@/api/material";
import { addInventoryApi, editApi } from "@/api/inventory/index";
import { setTimeout } from "timers/promises";

const { getList,listParm,sizeChange,currentChange,tableData } = useTable()
//弹框属性
const { dialog, onClose, onShow } = useDialog();

//显示弹框
const show = async (type: string, row?: InventoryType) => {
  //获取用户库管员
//   await getUserList();
  //设置弹框属性
  dialog.title = Title.ADD
  dialog.height = 320;
  dialog.width = 680;
    //编辑，设置数据回显
    // if (row) {
    //   nextTick(() => {
    //     Object.assign(addModel, row);
    //   });
    // }
  onShow();
  //清空表单
    addFormRef.value?.resetFields();
    // addModel.type = type;
};

//表单ref属性
const addFormRef = ref<FormInstance>();

//表单绑定的对象
// const addModel = reactive<MaterialType>({

// });

const loading = ref(false)

const tableRef = ref<VxeTableInstance<MaterialType>>()

const updateRowStatus = (params: any) => {
    const $table = tableRef.value
    if ($table) {
      return $table.updateStatus(params)
    }
  }

//注册事件
const emits = defineEmits(['reFresh'])

//表单提交
const commit = () => {

loading.value = true
  let res = null;
  
  const $table = tableRef.value
  let selectRecords:any[]
  if ($table) {
    selectRecords = $table.getCheckboxRecords()
    console.log(selectRecords)
    // let res = null;
    res = addInventoryApi(selectRecords)
    emits('reFresh')
    onClose();
    // const insertRecords = $table.getInsertRecords()
    // if(insertRecords && insertRecords.length >0) {
    //   addModel.shelvesList = insertRecords
    // }
  }



};

//暴露出去
defineExpose({
  show,
});
</script>

<style scoped>

</style>