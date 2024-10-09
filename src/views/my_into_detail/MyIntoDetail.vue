<template>
    <el-container class="mainclass" :style="{ height: mainHeight + 'px' }">
        <el-aside width="30%" class="left_side">
            <div class="title">入库时间</div>
            <el-divider />
            <el-tree :data="treeData.list"
                     :props="defaultProps"
                      @node-click="handleNodeClick"
                      node-key="intoId"
                      default-expand-all />
        </el-aside>
        <el-main class="right_main">
            <div class="title">入库信息</div>
            <el-divider />
            <!-- 表格 -->
            <el-table :data="tableListNode.list" border stripe>
                <el-table-column type="expand">
                    <template #default="scope">
                        <el-table :data="scope.row.children" border stripe>
                            <el-table-column prop="image" width="90" label="物资图片" align="center">
                                <template #default="scope">
                                    <el-image style="width: 60px; height: 60px; border-radius: 50%"
                                        :src="scope.row.image"></el-image>
                                </template>
                            </el-table-column>
                            <el-table-column prop="infoName" label="物资名称"></el-table-column>
                            <el-table-column prop="specs" label="规格"></el-table-column>
                            <el-table-column prop="unit" label="单位"></el-table-column>
                            <el-table-column prop="num" label="数量"></el-table-column>
                        </el-table>
                    </template>
                </el-table-column>
                <el-table-column prop="province" label="省份"></el-table-column>
                <el-table-column prop="detailSource" label="详细来源"></el-table-column>
                <el-table-column prop="name" label="联系人"></el-table-column>
                <el-table-column prop="phone" label="联系电话"></el-table-column>
                <el-table-column prop="email" label="邮箱"></el-table-column>
                <el-table-column prop="type" label="类型" align="center">
                    <template #default="scope">
                        <el-tag v-if="scope.row.type == '1'" size="default">捐赠</el-tag>
                        <el-tag v-if="scope.row.type == '2'" type="success" size="default">下拨</el-tag>
                        <el-tag v-if="scope.row.type == '3'" type="warning" size="default">采购</el-tag>
                        <el-tag v-if="scope.row.type == '4'" type="danger" size="default">借用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="createTime" label="创建时间"></el-table-column>
                <el-table-column label="操作" align="center" width="110">
                    <template #default="scope">
                        <el-button :icon="Edit" type="primary" size="default" @click="">审核</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-main>
    </el-container>
</template> 

<script setup lang="ts">
import { nextTick, onMounted, reactive, ref } from 'vue';
import { Search, Edit, Printer, Close, Delete } from "@element-plus/icons-vue";
import { IntoTree,SelectNode } from "@/api/into/IntoModel";
import { getParentApi,getListByNodeApi } from "@/api/into/index";
import useDetailTable from '@/composables/into/useDetailTable';
const { listParm, resetBtn, searchBtn, tableList } = useDetailTable();

const mainHeight = ref(0)

onMounted(() => {
    getParent();
    nextTick(() => {
        mainHeight.value = window.innerHeight - 100
    })
})


const defaultProps = {
    children: 'children',
    label: 'title',
}

const getParent = async () => {
  let res = await getParentApi();
  if (res && res.code == 200) {
    treeData.list = res.data;
    console.log(treeData.list);
  }
};

const getTableList = async() => {
    let res = await getListByNodeApi(selectNode)
    console.log(res)
    console.log(res.data)
    if(res && res.code == 200){
        tableListNode.list = res.data.records
    }
}

const selectNode = reactive<SelectNode>({
    currentPage: 1,
    pageSize: 10,
    parentId:''
})

const handleNodeClick = (data: IntoTree) => {
    console.log(data)
    selectNode.parentId = data.intoId;
    getTableList()
}

const treeData = reactive({
  list: [],
});

const tableListNode = reactive({
    list:[]
})

</script>

<style scoped>
.mainclass {
    padding: 20px 10px;
}

.left_side {
    border-right: 1px solid #dedfe6;
}

.right_main {
    padding: 0px;
}

.title {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>