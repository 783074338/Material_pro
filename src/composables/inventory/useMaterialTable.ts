import { reactive,ref,onMounted } from "vue";
import { MaterialParm } from "@/api/material/MaterialModel";
import { getMaterialListApi } from "@/api/inventory/index"
export default function useMaterialTable(){
    const tableData = ref([])

    //列表查询参数
    const listParm = reactive<MaterialParm>({
        currentPage:1,
        pageSize:10,
        infoName:'',
        total:0
    })

    //列表
    const getList = async()=>{
        let res = await getMaterialListApi(listParm)
        if(res && res.code == 200){
            //设置表格数据
            tableData.value = res.data.records;
            //设置分页总条数
            listParm.total = res.data.total;
        }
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
        getList()
        // nextTick(()=>{
        //     tableHeight.value = window.innerHeight - 230
        // })
    })

    return{
        getList,
        listParm,
        sizeChange,
        currentChange,
        tableData
    }
}