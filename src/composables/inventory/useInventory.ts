import { InventoryType } from "@/api/inventory/InventoryModel"
import { EditType } from "@/type/BaseEnum"
import { nextTick, onMounted,ref, reactive } from "vue"
import useInstance from "@/hooks/useInstance"
import { ElMessage } from "element-plus"
import { FuncList } from "@/type/BaseType"

// getList:FuncList
export default function useInventory(getList:FuncList){
    //弹框属性
    const addRef = ref<{ show: (type: string, row?: InventoryType) => void }>()

    const { global } = useInstance()

    //新增
    const addBtn = () => {
        addRef.value?.show(EditType.ADD)
    }

    return{
        addBtn,
        addRef
    }
}