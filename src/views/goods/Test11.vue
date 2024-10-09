<template>
    <div>
      <vxe-button @click="printEvent">设置顶部和底部</vxe-button>
      <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
    </div>
  </template>
  
  <script lang="ts" setup>
  import { ref, reactive,onMounted } from 'vue'
  import type { VxeGridInstance, VxeGridProps } from 'vxe-table'
  import { MaterialType } from "@/api/material/MaterialModel"
  import { getListApi } from "@/api/material"
  import { MaterialParm } from "@/api/material/MaterialModel"
  import useSelectCategory from "@/composables/material/useSelectCategory"
  import { loginStore } from "@/store/login/index";
  import useTable from "@/composables/user/useTable";
  import useUser from "@/composables/user/useUser";

      //下拉分类
      const { categoryData, getCateList } = useSelectCategory();
      //获取store
      const store = loginStore()
  
  interface RowVO {
    id: number
    name: string
    role: string
    sex: string
    age: number
    address: string
  }
  
  const gridRef = ref<VxeGridInstance<MaterialType>>()
  
  const gridOptions = reactive<VxeGridProps<MaterialType>>({
    border: true,
    columns: [
      { type: 'seq', width: 70 },
      { field: 'infoName', title: '物资名称' },
      { field: 'specs', title: '物资规格' },
      { field: 'unit', title: '单位' }
    ],
    data:[]
    /*
    data: [
      { id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'test abc' },
      { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou' },
      { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai' },
      { id: 10004, name: 'Test4', role: 'Designer', sex: 'Women', age: 24, address: 'Shanghai' }
    ]
      */
  })
  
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
  
  // 打印顶部内容模板
  const topHtml = `
  <h1 class="title">盘库单</h1>
  <div class="my-top">
    <div class="my-list-row">
      <div class="my-list-col">商品名称：vxe-table</div>
      <div class="my-list-col">发货单号：X2665847132654</div>
      <div class="my-list-col">发货日期：2020-09-20</div>
    </div>
    <div class="my-list-row">
      <div class="my-list-col">收货姓名：小徐</div>
      <div class="my-list-col">收货地址：火星第七区18号001</div>
      <div class="my-list-col">联系电话：10086</div>
    </div>
  </div>
  `
  
  // 打印底部内容模板
  const bottomHtml = `
  <div class="my-bottom">
    <div class="my-list-row">
      <div class="my-list-col"></div>
      <div class="my-list-col">创建人：小徐</div>
      <div class="my-list-col">创建日期：2020-09-20</div>
    </div>
  </div>
  `
  
  const printEvent = () => {
    const $grid = gridRef.value
    if ($grid) {
      $grid.print({
        sheetName: '打印出货单据',
        style: printStyle,
        beforePrintMethod ({ html }) {
          return topHtml + html + bottomHtml
        }
      })
    }
  }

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
            //tableData.value = res.data.records;
            gridOptions.data = res.data.records;
            //设置分页总条数
            listParm.total = res.data.total;
        }
    }
    onMounted(()=>{
     
        let userId = store.getUserId
        //store.setUserId(res.data.userId)
        
        
        //console.log(res)

        getList()

        getCateList();
    //   nextTick(()=>{
     //       tableHeight.value = window.innerHeight - 230
     //   })
    })


  </script>
  