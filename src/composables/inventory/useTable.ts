import { reactive,ref,onMounted } from "vue";
import { InventoryType,InventoryParm } from "@/api/inventory/InventoryModel"
import { getApplyApi, getListApi } from "@/api/inventory/index"

export default function useTable(){
    const tableData = ref([])
    const applyData = ref([])

    //列表查询参数
    const listParm = reactive<InventoryParm>({
        currentPage:1,
        pageSize:10,
        inventoryId:1,
        categoryName:'',
        type:'',
        num:0,
        status:'',
        inventoryNum:0,
        total:0
    })

    //查询列表
    const getList = async()=>{
        let res = await getListApi(listParm)
        if(res && res.code == 200){
            //设置表格数据
            tableData.value = res.data.records;
            //设置分页总条数
            listParm.total = res.data.total;
        }
    }

    //审核列表
    const getApply = async()=>{
        let res = await getApplyApi(listParm)
        if(res && res.code == 200){
            //设置表格数据
            applyData.value = res.data.records;
            //设置分页总条数
            listParm.total = res.data.total;
        }
    }

    const submitBtn = () =>{
        // const $table = tableRef.value
    }

    //页容量改变时触发
    const sizeChange = (size:number)=>{
        listParm.pageSize = size;
        getList()
    }

    //页数改变时触发
    const currentChange = (page:number)=>{
        listParm.currentPage = page;
        getList()
    }

    onMounted(()=>{
        console.log("数据")
        console.log(tableData)
        console.log(applyData)
        getList()
        getApply()
        // nextTick(()=>{
        //     tableHeight.value = window.innerHeight - 230
        // })
    })
    
    return{
        getList,
        listParm,
        sizeChange,
        currentChange,
        tableData,
        submitBtn,
        applyData
    }
}