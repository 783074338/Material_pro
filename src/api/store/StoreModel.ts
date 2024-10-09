//定义列表参数类型
export type StoreParm = {
    currentPage:number,
    pageSize:number,
    storeId:number,
    storeName:String,
    locate:String,
    storeType:String,
    storeAdmin:String,
    username:String,
    total:number
}
//定义库房信息数据类型
export type StoreType = {
    storeId:number,
    storeName:string,
    locate:string,
    storeType:String,
    storeAdmin:string,
    username:string,
    type:string,
    shelvesList:ShelvesType[]

}
//定义角色下拉选择数据类型
export type SelectType = {
    value: string,
    label: string
}
//下拉数据列表
export type SelectTypeList = {
    list: SelectType[]
}

//加入的数据类型
export type AddShelvesType = {
    list:ShelvesType[]
}

export type SearchList = {
    list: StoreType[]
}

export type ShelvesType = {
    storeId:number,
    shelvesId: number,
    shelvesName: string
}