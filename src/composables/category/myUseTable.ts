import { CategoryParm } from "@/api/mycategory/CategoryModel";
import { nextTick, onMounted, reactive, ref } from "vue";
import { getListApi } from "@/api/mycategory";
export default function useTable(){
    const tableHeight = ref(0)
    const tableList = reactive({
        list:[]
    })
    const listParm = reactive<CategoryParm>({
        categoryName:'',
        currentPage:1,
        pageSize:10,
        total:0
    })
    const getList = async()=>{
        let res = await getListApi(listParm)
        if(res && res.code == 200){
            tableList.list = res.data.records;
            listParm.total = res.data.total;
        }
    }
    const searchBtn = ()=>{
        getList()
    }
    const resetBtn = ()=>{
        listParm.categoryName = ''
        getList()
    }
    const sizeChange = (size:number)=>{
        listParm.pageSize = size;
        getList()
    }
    const currentChange = (page:number)=>{
        listParm.currentPage = page;
        getList()
    }
    onMounted(()=>{
        getList()
        nextTick(()=>{
            tableHeight.value = window.innerHeight - 230
        })
    })
    return{
        listParm,
        getList,
        searchBtn,
        resetBtn,
        tableList,
        sizeChange,
        currentChange,
        tableHeight
    }
}