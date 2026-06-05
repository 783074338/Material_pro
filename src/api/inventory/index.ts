import http from "@/http";
import { InventoryType, InventoryParm } from "./InventoryModel";
import { MaterialParm } from "../material/MaterialModel";

//列表
export const getListApi = (parm:InventoryParm)=>{
    return http.get("/api/inventory/getList",parm)
}

//审核列表
export const getApplyApi = (parm:InventoryParm)=>{
    return http.get("/api/inventory/getApply",parm)
}

//盘盈入库单
export const intoApplyApi = (parm:any)=>{
    return http.post("/api/into/intoApply",parm)
}

//盘亏出库单
export const sendApplyApi = (parm:any)=>{
    return http.post("/api/send/sendApply",parm)
}

//物资列表
export const getMaterialListApi = (parm:MaterialParm)=>{
    return http.get("/api/materialInfo/list",parm)
}

export const addInventoryApi = (parm:any[])=>{
    return http.post("/api/inventory/inventorySave",parm)
}

//审核
export const inventoryApplyApi = (parm:any[])=>{
    return http.post("/api/inventory/inventoryApply",parm)
}

export const editApi = (parm:InventoryType)=>{
    return http.put("/api/inventory/inventoryEdit",parm)
}

//状态更改
export const statusEditApi = (parm:InventoryType)=>{
    return http.put("/api/inventory/statusEdit",parm)
}

export const deleteApi = (inventoryId:number)=>{
    return http.delete(`/api/inventory/delete/${inventoryId}`)
}