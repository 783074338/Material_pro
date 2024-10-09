import { SelectTypeList } from "@/api/user/UserModel";
import { reactive } from "vue";
import { getSelectApi } from "@/api/store";
export default function useSelectUser(){
    //用户数据
    const userData = reactive<SelectTypeList>({
        list:[]
    })
    //获取数据
    const getUserList = async()=>{
        let res = await getSelectApi()
        if(res && res.code == 200){
            userData.list = res.data;
        }
    }
    return{
        userData,
        getUserList
    }
}