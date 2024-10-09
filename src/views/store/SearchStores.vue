<template>
    <SysDialog
        :title="dialog.title"
        :width="dialog.width"
        :height="dialog.height"
        :visible="dialog.visible"
        @onClose="onClose"
     >
     <template v-slot:content>
        <el-table :height="tableHeight" :data="searchList.list" border stripe>
            <el-table-column type="expand">
              <template #default="scope">
                <el-table :data="scope.row.children" border stripe>
                  <el-table-column prop="shelvesName" label="货架名称"></el-table-column>
                  <el-table-column prop="shelvesId" label="编号"></el-table-column>
                </el-table>
              </template>
            </el-table-column>
            <el-table-column prop="storeName" width="90" label="库房名称" align="center"></el-table-column>
            <el-table-column prop="locate" label="位置"></el-table-column>
            <el-table-column prop="storeType" label="库房类型" align="center">
                <template #default="scope">
                  <el-tag v-if="scope.row.storeType == '0'" size="default">正品仓</el-tag>
                  <el-tag v-if="scope.row.storeType == '1'" type="success" size="default"
                    >不合格品仓</el-tag
                  >
                  <el-tag v-if="scope.row.storeType == '2'" type="warning" size="default"
                    >待检仓</el-tag
                  >
                </template>
            </el-table-column>
            <el-table-column prop="storeAdmin" label="库管员"></el-table-column>
        </el-table>
      </template>
     </SysDialog>
</template>
  
<script setup lang="ts">
import SysDialog from "@/components/SysDialog.vue";
import useDialog from "@/hooks/useDialog";
import { ElMessage, FormInstance } from "element-plus";
import { nextTick, reactive, ref } from "vue";
import { EditType, Title } from "@/type/BaseEnum";
import { Plus } from "@element-plus/icons-vue";
import { StoreType } from "@/api/store/StoreModel";
import useStore from "@/composables/store/useStore";
import useTable from "@/composables/store/useTable";

const {
    tableHeight,
    tableList,
    searchList,
    getListById
} = useTable();
//弹框属性
const { dialog, onClose, onShow } = useDialog();
//显示弹框
const show = async (row: StoreType) => {
  //获取详情
  await getListById(row.storeId)
  //设置弹框属性
  dialog.title = '查询'
  dialog.height = 320;
  dialog.width = 680;
  onShow();
  //清空表单
//   addFormRef.value?.resetFields();
//   addModel.type = type;


};
//暴露出去
defineExpose({
  show,
});
</script>
  
<style scoped></style>
  