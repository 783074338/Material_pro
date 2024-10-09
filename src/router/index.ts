import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/Index.vue'
export const constantRoutes: Array<RouteRecordRaw> = [
  {
    path: "/login",
    component: () => import('@/views/login/Index.vue'),
    name: "login"
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        component: () => import('@/layout/dashboard/Index.vue'),
        name: 'dashboard',
        meta: {
          title: '首页',
          icon: '#icondashboard'
        }
      }
    ]
  }
]
const routes: Array<RouteRecordRaw> = [
  {
    path: "/login",
    component: () => import('@/views/login/Index.vue'),
    name: "login"
  },
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        component: () => import('@/layout/dashboard/Index.vue'),
        name: 'dashboard',
        meta: {
          title: '首页',
          icon: '#icondashboard'
        }
      }
    ]
  },
  {
    path: "/system",
    component: Layout,
    name: "system",
    meta: {
      title: "系统管理",
      icon: "el-icon-menu",
      roles: ["sys:manage"]
    },
    children: [
      {
        path: "/userList",
        component: () => import('@/views/system/user/UserList.vue'),
        name: "userList",
        meta: {
          title: "用户管理",
          icon: "el-icon-s-custom",
          roles: ["sys:user"]
        },
      },
      {
        path: "/roleList",
        component: () => import('@/views/system/role/RoleList.vue'),
        name: "roleList",
        meta: {
          title: "角色管理",
          icon: "el-icon-s-tools",
          roles: ["sys:role"]
        },
      },
      {
        path: "/menuList",
        component: () => import('@/views/system/menu/MenuList.vue'),
        name: "menuList",
        meta: {
          title: "权限管理",
          icon: "el-icon-document",
          roles: ["sys:menu"]
        },
      },
    ]
  },
  {
    path: "/goodsRoot",
    component: Layout,
    name: "goodsRoot",
    meta: {
      title: "物资管理",
      icon: "Setting",
      roles: ["sys:goodsRoot"],
    },
    children: [
      {
        path: "/goodsType",
        component: () => import('@/views/goods/goodsType.vue'),
        name: "goodsType",
        meta: {
          title: "物资类型",
          icon: "UserFilled",
          roles: ["sys:goodsType"],
        },
      },
      {
        path: "/myGoodsType",
        component: () => import('@/views/goods/myGoodsType.vue'),
        name: "myGoodsType",
        meta: {
          title: "我的物资类型",
          icon: "UserFilled",
          roles: ["sys:goodsType"],
        },
      },
      {
        path: "/goodsList",
        component: () => import('@/views/goods/GoodsList.vue'),
        name: "goodsList",
        meta: {
          title: "物资信息",
          icon: "Wallet",
          roles: ["sys:goodsList"],
        },
      },
      {
        path: "/test1",
        component: () => import('@/views/goods/Test1.vue'),
        name: "test1",
        meta: {
          title: "可编辑状态",
          icon: "Wallet",
          roles: ["sys:goodsList"],
        },
      },
      {
        path: "/test9",
        component: () => import('@/views/goods/Test9.vue'),
        name: "test9",
        meta: {
          title: "有下拉列表的编辑表格",
          icon: "Wallet",
          roles: ["sys:goodsList"],
        },
      }
    ]
  },
  {
    path: "/sendRoot",
    component: Layout,
    name: "sendRoot",
    meta: {
      title: "发放管理",
      icon: "Setting",
      roles: ["sys:sendRoot"],
    },
    children: [
      {
        path: "/sendInfo",
        component: () => import('@/views/send/SendInfo.vue'),
        name: "sendInfo",
        meta: {
          title: "物资发放",
          icon: "UserFilled",
          roles: ["sys:sendInfo"],
        },
      },
      {
        path: "/sendDetail",
        component: () => import('@/views/send_detail/SendDetail.vue'),
        name: "sendDetail",
        meta: {
          title: "发放记录",
          icon: "Wallet",
          roles: ["sys:sendDetail"],
        },
      }
    ]
  },
  {
    path: "/intoRoot",
    component: Layout,
    name: "intoRoot",
    meta: {
      title: "物资入库",
      icon: "Wallet",
      roles: ["sys:intoRoot"],
    },
    children: [
      {
        path: "/intoInfo",
        component: () => import('@/views/into/IntoInfo.vue'),
        name: "intoInfo",
        meta: {
          title: "物资入库",
          icon: "UserFilled",
          roles: ["sys:intoInfo"],
        },
      },
      {
        path: "/intoDetail",
        component: () => import('@/views/into_detail/IntoDetail.vue'),
        name: "intoDetail",
        meta: {
          title: "入库记录",
          icon: "Wallet",
          roles: ["sys:intoDetail"],
        },
      },
      {
        path: "/myIntoDetail",
        component: () => import('@/views/my_into_detail/MyIntoDetail.vue'),
        name: "myIntoDetail",
        meta: {
          title: "我的入库记录",
          icon: "Wallet",
          roles: ["sys:intoDetail"],
        }
      },
    ],
  },
  {
    path: "/noticeRoot",
    component: Layout,
    name: "noticeRoot",
    meta: {
      title: "公告管理",
      icon: "Wallet",
      roles: ["sys:noticeRoot"],
    },
    children: [
      {
        path: "/notice",
        component: () => import('@/views/notice/Index.vue'),
        name: "notice",
        meta: {
          title: "公告列表",
          icon: "UserFilled",
          roles: ["sys:notice"],
        },
      }
    ]
  },
  {
    path: "/storeRoot",
    component: Layout,
    name: "storeRoot",
    meta: {
      title: "库房管理",
      icon: "Wallet",
      roles: ["sys:storeRoot"],
    },
    children: [
      {
        path: "/store",
        component: () => import('@/views/store/Index.vue'),
        name: "store",
        meta: {
          title: "库房管理",
          icon: "Wallet",
          roles: ["sys:store"],
        },
      }
    ]
  },
  {
    path: "/inventoryRoot",
    component: Layout,
    name: "inventoryRoot",
    meta: {
      title: "盘库",
      icon: "Wallet",
      roles: ["sys:inventoryRoot"],
    },
    children: [
      {
        path: "/generate",
        component: () => import('@/views/inventory/Generate.vue'),
        name: "generate",
        meta: {
          title: "生成盘库单",
          icon: "UserFilled",
          roles: ["sys:generate"],
        },
      },
      {
        path: "/inventory",
        component: () => import('@/views/inventory/Inventory.vue'),
        name: "inventory",
        meta: {
          title: "盘库",
          icon: "Wallet",
          roles: ["sys:inventory"],
        },
      },
      {
        path: "/apply",
        component: () => import('@/views/inventory/Apply.vue'),
        name: "apply",
        meta: {
          title: "审核",
          icon: "Wallet",
          roles: ["sys:apply"],
        }
      },
    ],
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes
})

export default router