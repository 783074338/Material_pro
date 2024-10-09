import { CategoryType } from "@/api/mycategory/CategoryModel"
import { EditType } from "@/type/BaseEnum"
import { FuncList } from "@/type/BaseType"
import { ref } from "vue"
import useInstance from "@/hooks/useInstance"
import { deleteApi } from "@/api/mycategory"
import { ElMessage } from "element-plus"
export default function useCategory(getList: FuncList) {
    const { global } = useInstance()
    const addRef = ref<{ show: (type: string, row?: CategoryType) => void }>()
    const addBtn = () => {
        addRef.value?.show(EditType.ADD)
    }
    const editBtn = (row: CategoryType) => {
        addRef.value?.show(EditType.EDIT, row)
    }
    const deleteBtn = async(row: CategoryType) => {
        const confirm = await global.$myconfirm('确定删除该数据吗?')
        if(confirm){
            let res = await deleteApi(row.categoryId)
            if(res && res.code == 200){
                ElMessage.success(res.msg)
                getList()
            }
        }
    }
    return {
        addBtn,
        editBtn,
        deleteBtn,
        addRef,
        global
    }
}