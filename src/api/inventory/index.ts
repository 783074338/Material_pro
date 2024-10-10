import http from "@/http";
import { InventoryType, InventoryParm } from "./InventoryModel";

export const addApi = (parm:InventoryType)=>{
    return http.post("/api/inventory/inventorySave",parm)
}