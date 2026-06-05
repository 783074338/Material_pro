
export type InventoryParm = {
    currentPage:number,
    pageSize:number,
    inventoryId:number,
    categoryName:String,
    type:String,
    num:number,
    status:String,
    inventoryNum:number,
    total:number
}

export type InventoryType = {
    inventoryId:number,
    categoryName:String,
    type:String,
    num:number,
    status:String,
    inventoryNum:number
}

export type InventoryApplyType = {

    categoryName:String,
    type:String,
    value:number
}