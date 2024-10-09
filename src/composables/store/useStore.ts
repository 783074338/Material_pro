import { StoreType } from "@/api/store/StoreModel"
import { EditType } from "@/type/BaseEnum"
import { nextTick, onMounted,ref, reactive } from "vue"
import { deleteApi } from "@/api/store"
import useInstance from "@/hooks/useInstance"
import { ElMessage } from "element-plus"
import { FuncList } from "@/type/BaseType"
import useTable from "@/composables/store/useTable";
import { StoreParm } from "@/api/store/StoreModel";

// import { getListByIdApi } from "@/api/store/index";
// import { SelectTypeList } from "@/api/store/StoreModel";
// import { reactive } from "vue";
// import { getListApi } from "@/api/store";
export default function useStore(getList:FuncList) {
  
    //弹框属性
    const addRef = ref<{ show: (type: string, row?: StoreType) => void }>()
    const searchRef = ref<{ show: (row?: StoreType) => void}>()

    const { getListById,searchList }=useTable()
    const { global } = useInstance()


    //新增
    const addBtn = () => {
        addRef.value?.show(EditType.ADD)
    }
    //编辑
    const editBtn = (row: StoreType) => {
        addRef.value?.show(EditType.EDIT, row)
    }
    //详情
    const searchBtn = (row: StoreType) => {
        console.log("row.storeId:"+row.storeId)
        // getListById(row.storeId)
        // console.log("searchList.list:" + searchList.list)
        searchRef.value?.show(row)
    }
    //删除
    const deleteBtn = async(row: StoreType) => {
        console.log(row.storeId)
        const cofirm = await global.$myconfirm('确定删除该数据吗？')
        if(cofirm){
            let res = await deleteApi(row.storeId)
            if(res && res.code == 200){
                ElMessage.success(res.msg)
                getList()
            }
        }
    }
        // //下拉列表数据
        // const categoryData = reactive<SelectTypeList>({
        //     list:[]
        // })
        // //获取数据
        // const getCateList = async()=>{
        //     let res = await getListApi()
        //     if(res && res.code == 200){
        //         categoryData.list = res.data;
        //     }
        // }
    return {
        addBtn,
        editBtn,
        deleteBtn,
        addRef,
        global,
        searchBtn,
        searchRef,

    }
}