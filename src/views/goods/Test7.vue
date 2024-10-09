<template>
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
      <el-tab-pane label="User" name="first">User
        <el-form :model="form" label-width="120px">
          <el-form-item label="Activity name">
            <el-input v-model="form.name" />
          </el-form-item>
          <el-form-item label="Activity zone">
            <el-select v-model="form.region" placeholder="please select your zone">
              <el-option label="Zone one" value="shanghai" />
              <el-option label="Zone two" value="beijing" />
            </el-select>
          </el-form-item>
          <el-form-item label="Activity time">
            <el-col :span="11">
              <el-date-picker
                v-model="form.date1"
                type="date"
                placeholder="Pick a date"
                style="width: 100%"
              />
            </el-col>
            <el-col :span="2" class="text-center">
              <span class="text-gray-500">-</span>
            </el-col>
            <el-col :span="11">
              <el-time-picker
                v-model="form.date2"
                placeholder="Pick a time"
                style="width: 100%"
              />
            </el-col>
          </el-form-item>
          <el-form-item label="Instant delivery">
            <el-switch v-model="form.delivery" />
          </el-form-item>
          <el-form-item label="Activity type">
            <el-checkbox-group v-model="form.type">
              <el-checkbox label="Online activities" name="type" />
              <el-checkbox label="Promotion activities" name="type" />
              <el-checkbox label="Offline activities" name="type" />
              <el-checkbox label="Simple brand exposure" name="type" />
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="Resources">
            <el-radio-group v-model="form.resource">
              <el-radio label="Sponsor" />
              <el-radio label="Venue" />
            </el-radio-group>
          </el-form-item>
          <el-form-item label="Activity form">
            <el-input v-model="form.desc" type="textarea" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit">Create</el-button>
            <el-button>Cancel</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="手工编辑" name="second">
        <Test1></Test1>
      </el-tab-pane>
      <el-tab-pane label="插入数据" name="third">
        <Test2></Test2>
      </el-tab-pane>
      <el-tab-pane label="编辑状态" name="fourth">
        <Test9></Test9>
      </el-tab-pane>
      <el-tab-pane label="新增物资" name="six">
        <Test6></Test6>
      </el-tab-pane>
      <el-tab-pane label="唯一下拉列表项" name="seven">
        <Test10></Test10>
      </el-tab-pane>
      <el-tab-pane label="打印表格" name="eight">
        <Test11></Test11>
      </el-tab-pane>
    </el-tabs>
  </template>
  <script lang="ts" setup>
  import { ref } from 'vue'
  import type { TabsPaneContext } from 'element-plus'
  import { reactive } from 'vue';
  import Test2 from "./Test2.vue"
  import Test1 from "./Test1.vue"
  import Test9 from "./Test9.vue"
  import Test6 from "./Test6.vue"
  import Test10 from "./Test10.vue"
  import Test11 from "./Test11.vue"
  
  const activeName = ref('first')
  
  // do not use same name with ref
const form = reactive({
  name: '',
  region: '',
  date1: '',
  date2: '',
  delivery: false,
  type: [],
  resource: '',
  desc: '',
})

const handleClick = (tab: TabsPaneContext, event: Event) => {
    //form.name = tab.paneName

    form.name = tab.paneName ? tab.paneName.toLocaleString() : ""
    console.log(tab, event)
  }

const onSubmit = () => {
  console.log('submit!')
}
  </script>
  
  <style>
  .demo-tabs > .el-tabs__content {
    padding: 32px;
    color: #6b778c;
    font-size: 32px;
    font-weight: 600;
  }
  </style>