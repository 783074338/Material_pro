<template>
    <el-main>
        <el-button v-if="global.$hasPerm(['sys:store:add'])"
         :icon="Plus"
         type="primary" 
         @click="addBtn"
         >新增</el-button>

        <el-table :height="tableHeight" :data="tableList.list" border stripe>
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
            <el-table-column prop="username" label="库管员"></el-table-column>
            <el-table-column label="操作" v-if="global.$hasPerm(['sys:store:edit', 'sys:store:delete'])"
                align="center" width="300">
                <template #default="scope">
                    <el-button
                     v-if="global.$hasPerm(['sys:store:edit'])"
                     type="primary" 
                     :icon="Edit" size="default"
                    @click="editBtn(scope.row)"
                    >编辑</el-button>
                    <el-button
                    v-if="global.$hasPerm(['sys:store:info'])"
                     type="info" 
                     size="default" 
                     :icon="Search"
                     @click="searchBtn(scope.row)"
                     >详细信息</el-button>
                    <el-button
                     v-if="global.$hasPerm(['sys:store:delete'])"
                     type="danger" 
                     :icon="Delete" 
                     size="default"
                     @click="deleteBtn(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <AddShelves ref="addRef" @reFresh="getList"></AddShelves>

        <SearchStores ref="searchRef"></SearchStores>
    </el-main>
</template>
  
<script setup lang="ts">
import AddShelves from "./AddShelves.vue";
import SearchStores from "./SearchStores.vue";
import { Search, Edit, Plus, Close, Delete } from "@element-plus/icons-vue";
import useTable from "@/composables/store/useTable";
import useStore from "@/composables/store/useStore";

const {
    tableHeight,
    listParm,
    getList,
    tableList,
    sizeChange,
    currentChange,
} = useTable();
const { addBtn, editBtn, deleteBtn, addRef, global,searchBtn,searchRef } = useStore(getList);

//这是测试，在此位置有修改 张志刚

</script>
  
<style scoped></style>