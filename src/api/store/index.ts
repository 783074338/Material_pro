import http from "@/http";
import { StoreParm, StoreType,ShelvesType } from "./StoreModel";
//图片上传
// export const uploadImageApi = (parm: object) => {
//     return http.upload("/api/upload/uploadImage", parm)
// }
//新增库房
export const addApi = (parm:StoreType)=>{
    return http.post("/api/store/intoSave",parm)
}
//新增货架
export const shelevesAdd = (parm:ShelvesType)=>{
    return http.post("/api/store/shelvesSave",parm)
}
//列表
export const getListApi = (parm:StoreParm)=>{
    return http.get("/api/store/getList",parm)
}
//获取详情
export const getListByIdApi = (parm:StoreParm)=>{
    return http.get("/api/store/getListById",parm)
}
//编辑库房
export const editApi = (parm:StoreType)=>{
    return http.put("/api/store/storeEdit",parm)
}
//编辑货架
export const shelvesEdit = (parm:ShelvesType)=>{
    return http.put("/api/store/shelvesEdit",parm)
}
//删除库房
export const deleteApi = (storeId:number)=>{
    return http.delete(`/api/store/${storeId}`)
}
//删除货架
export const shelvesDelete = (shelvesId:number)=>{
    return http.delete(`/api/shelves/${shelvesId}`)
}
//用户下拉列表
export const getSelectApi = ()=>{
    return http.get("/api/user/getSelect")
}