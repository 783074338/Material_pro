import http from "@/http";
import { CategoryParm, CategoryType } from "./CategoryModel";
//新增
export const addApi = (parm:CategoryType)=>{
    return http.post("/api/mycategory",parm)
}
//列表
export const getListApi = (parm:CategoryParm)=>{
    return http.get("/api/mycategory/list",parm)
}
//编辑
export const editApi = (parm:CategoryType)=>{
    return http.put("/api/mycategory",parm)
}
//删除
export const deleteApi = (categoryId:string)=>{
    return http.delete(`/api/mycategory/${categoryId}`)
}
//列表
export const getSelectApi = ()=>{
    return http.get("/api/mycategory/getSelect")
}