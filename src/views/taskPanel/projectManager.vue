<template>
    <div class="all">
        <!-- 左上 -->
        <div class="upleft">
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>基本信息</span>
                    <el-button style="float: right; padding: 3px 0" type="text"></el-button>
                </div>
                <div  class="text item">
                  <el-row :gutter="20" style="line-height:50px">
                    <el-col :span="8">
                      <div class="grid-content bg-purple">
                        <span>项目名称：{{name}}</span>
                      </div>
                    </el-col>

                    <el-col :span="8">
                      <div class="grid-content bg-purple">
                        <span>状态：</span>
                        <el-tag v-if="name == 'PMS'" effect="dark" size="small" type="success">正常</el-tag>
                      </div>
                    </el-col>
  
                    <el-col :span="8">
                      <div class="grid-content bg-purple" style="display:flex; flex-direction:row; align-items:center;">
                        <span>负责人：</span>
                        <el-image
                        style="width: 50px; height: 50px;border-radius: 25px;"
                        :src="url"
                        :fit="cover"></el-image>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row :gutter="20" style="margin-top:10px">
                    <el-col :span="12"><div class="grid-content bg-purple"></div>开始日期：2022-08-01</el-col>
                    <el-col :span="12"><div class="grid-content bg-purple"></div>结束日期：2022-10-01</el-col>
                  </el-row>

                  <div style="margin-top:20px">
                    <span>我的进度</span>

                    <el-progress :text-inside="true" :stroke-width="24" :percentage="jd" status="success" style="margin-top:10px"></el-progress>
                  </div>

                  <div>
                    <el-steps :active="1" style="margin-top:25px">
                      <el-step title="开始" description="这是一段很长很长很长的描述性"></el-step>
                      <el-step title="一阶段" description="这是一段很长很长很长的描"></el-step>
                      <el-step title="二阶段" description="这是一段很长很长很长的文字"></el-step>
                      <el-step title="结束" description="这是一段很长很长很性文字"></el-step>
                    </el-steps>
                  </div>
                </div>
            </el-card>
        </div>
        <!-- 右上 -->
        <div class="upright">
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>我的统计</span>
                    <el-button  style="float: right; padding: 3px 0" type="text"></el-button>
                </div>
                <div>
                    <div  class="echart" id="mychart" style="width: 800px;height:300px;"></div>
                </div>
            </el-card>
        </div>
        <!-- 左下 -->
        <div class="leftlower">
            <el-card class="box-card">
                <div slot="header" class="clearfix">
                    <span>我的任务</span>
                </div>
                <div>
                    <div id="chartLineBox" style="width: 750px;height:300px;"> </div>
                </div>
            </el-card>
        </div>
        <!-- 右下 -->
        <div class="rightlower">
            <el-card class="box-card">
                <el-tabs v-model="activeName" @tab-click="handleClick" style="margin-top:-23px">
                    <el-tab-pane label="用户管理" name="first">
                      <span slot="label">
                        <span class="span-box">
                          <i class="el-icon-tableware" style="margin-right:5px;"></i>
                          <span>已延迟任务</span>           
                        </span>
                      </span>
                        <template>
                        <el-table
                            border
                            :row-class-name="tableRowClassName"
                            :data="rightlower"
                            style="width: 100%"
                            height="390">
                            <el-table-column
                            fixed
                            prop="taskName"
                            label="任务名称"
                            width="150">
                            </el-table-column>
                            <el-table-column
                                prop="taskState"
                                label="状态"
                                show-overflow-tooltip
                                width="100"
                                column-key="taskState"
                                :filters="[{ text: '一', value: '3' }, { text: '二', value: 4 }]"
                                :filter-method="filterHandler"
                                :filter-multiple="true"
                                filter-placement="bottom-end"
                                >
                                <template slot-scope="scope">
                                  <span v-if="scope.row.taskState == 3" style="color:red">一级</span>
                                  <span v-if="scope.row.taskState == 4" style="color:aqua">一级</span>
                                </template>
                            </el-table-column>
                            <el-table-column
                            prop="priorityLevel"
                            label="优先级"
                            width="120">
                            </el-table-column>
                            <el-table-column
                            prop="planDays"
                            label="计划工数"
                            width="120">
                            </el-table-column>
                            <el-table-column
                            prop="planEndTime"
                            label="计划完成时间"
                            width="120">
                            </el-table-column>
                            <el-table-column
                            prop="remark"
                            label="备注"
                            width="320">
                            </el-table-column>
                        </el-table>
                        </template>
                    </el-tab-pane>
                    <el-tab-pane label="已延迟里程碑" name="second">
                      <template>
                        <el-table
                            border
                            :data="rightlowertwo"
                            style="width: 100%"
                            height="390">
                            <el-table-column
                            fixed
                            prop="milepostName"
                            label="里程碑名称"
                            width="150">
                            </el-table-column>
                            <el-table-column
                                prop="milepostState"
                                label="状态"
                                show-overflow-tooltip
                                width="100"
                                >
                                <template slot-scope="scope">
                                  <span v-if="scope.row.milepostState == 2" style="color:red">延期</span>
                                  <span v-if="scope.row.milepostState == 4" style="color:aqua">一级</span>
                                </template>
                            </el-table-column>
                            <el-table-column
                            prop="planStart"
                            label="计划开始时间"
                            width="120">
                            </el-table-column>
                            <el-table-column
                            prop="planEnd"
                            label="计划完成时间"
                            width="120">
                            </el-table-column>
                            <el-table-column
                            prop="remark"
                            label="备注"
                            width="320">
                            </el-table-column>
                        </el-table>
                        </template>
                    </el-tab-pane>
                </el-tabs>
            </el-card>
        </div>
    </div>
</template>

<script>
import * as echarts from "echarts";
import {getUpleft,getUpRight,getLeftLower,getRightLowerOne,getRightLowerTwo } from '@/api/taskPanel/projectManager';
export default {
    data() {
      return {
        upleft:{
          name:'',//项目名称
          avatar:'',//头像
          state:'',//状态
          createtime:'',//开始时间
          endtime:'',//结束时间
          progressRate:'',//项目进度
        },
        jd:'80',
        name:'PMS',
        url:'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        source: [
            ['product', '2015', '2016', '2017'],
            ['Matcha Latte', 43.3, 85.8, 93.7],
            ['Milk Tea', 83.1, 73.4, 55.1],
            ['Cheese Cocoa', 86.4, 65.2, 82.5],
            ['Walnut Brownie', 72.4, 53.9, 39.1]
          ],
        activeName: 'second',
        rightlower: [],
        rightlowertwo:[],
      }
    },
    mounted(){
        this.initEcharts();
        this.lineEcharts()
        this.getUpleft()
        this.getUpRight()
        this.getLeftLower()
        this.getRightLowerOne()
        this.getRightLowerTwo()
    },
    methods: {
    //获取左上信息
    getUpleft(){ 
    let projectId = 1
      getUpleft(projectId).then(res =>{
        console.log('左上',res)
        this.upleft.avatar = res.data.data.avatar //头像
        this.upleft.name = res.data.data.projectName//项目名称
        this.upleft.state = res.data.data.projectState //状态
        this.upleft.createtime = res.data.data.planStart //项目开始时间
        this.upleft.endtime = res.data.data.planEnd //项目结束时间
        this.upleft.progressRate = res.data.data.progressRate //项目进度
        // this.upleft.projectMilepostEntityList = res.data.data.projectMilepostEntityList //进度
      })
    },
    //右上
    getUpRight(){
    let projectId = 1
       getUpRight(projectId).then(res =>{
        console.log('右上',res)
       })
    },
    //左下
    getLeftLower(){
        let projectId = 1
        getLeftLower(projectId).then(res=>{
            console.log('左下',res)
        })
    },
    //右下1
    getRightLowerOne(){
        let projectId = 1
        getRightLowerOne(projectId).then(res =>{
            
            this.rightlower = res.data.data
            console.log('右下1',this.rightlower)
        })
    },
    //右下2
    getRightLowerTwo(){
        let projectId = 1
        getRightLowerTwo(projectId).then(res =>{
          // console.log('右2',res)
          this.rightlowertwo = res.data.data
          console.log('右2',this.rightlowertwo)
        })
    },
        //echarts
    initEcharts() {
      // 基本柱状图
      const option = {
        tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'cross',
                  crossStyle: {
                    color: '#999'
                  }
                }
              },
              legend: {
                icon: 'rect',//形状  类型包括 circle，rect,line，roundRect，triangle，diamond，pin，arrow，none
                itemWidth: 10,  // 设置宽度
                itemHeight: 4, // 设置高度
                itemGap: 24, // 设置间距
                data: ['最高温', '最低温'],
                textStyle: {
                    //文字样式
                    color: '#c1dafc',
                    fontSize: '12'
                },
                right: '30%'
              },
              xAxis: [
                {
                  type: 'category',
                  data: ['第一日', '第二日', '第三日', '第四日', '第五日', '第六日', '第七日', '第八日', '第九日', '第十日'],
                  axisPointer: {
                    type: 'shadow'
                  }
                }
              ],
              yAxis: [
                {
                  type: 'value',
                  name: '单位：(°C)',
                  min: 0,
                  max: 50,
                  interval: 10,
                  axisLabel: {
                    formatter: '{value}'
                  }
                }
              ],
              series: [
                {
                  name: '最高温',
                  type: 'bar',
                  barWidth: '50%', //粗细
                  data: [2.0, 4.9, 7.0, 23.2, 25.6, 76.7, 135.6, 162.2, 32.6, 20.0]
                },
              {
                name: '最低温',
                type: 'bar',
                barWidth: '50%',
                data: [2.6, 5.9, 9.0, 26.4, 28.7, 70.7, 175.6, 182.2, 48.7, 18.8]
              }
              ],
              color: ['#b1de6a', '#4ab0ee']
      };
      const myChart = echarts.init(document.getElementById("mychart"));
      myChart.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
    lineEcharts(){
      const option = {
        tooltip: {              //设置tip提示
                trigger: 'axis'
            },
            
            legend: {               //设置区分（哪条线属于什么）
                data:['实际完成数','计划完成数']
            },
            color: ['#8AE09F', '#FA6F53'],       //设置区分（每条线是什么颜色，和 legend 一一对应）
            xAxis: {                //设置x轴
                type: 'category',
                boundaryGap: false,     //坐标轴两边不留白
                data: ['2019-1-1', '2019-2-1', '2019-3-1', '2019-4-1', '2019-5-1', '2019-6-1', '2019-7-1',],
                name: 'DATE',           //X轴 name
                nameTextStyle: {        //坐标轴名称的文字样式
                    color: '#FA6F53',
                    fontSize: 16,
                    padding: [0, 0, 0, 20]
                },
                axisLine: {             //坐标轴轴线相关设置。
                    lineStyle: {
                        color: '#FA6F53',
                    }
                }
            },
            yAxis: {
                name: 'SALES VOLUME',
                nameTextStyle: {
                    color: '#FA6F53',
                    fontSize: 16,
                    padding: [0, 0, 10, 0]
                },
                axisLine: {
                    lineStyle: {
                        color: '#FA6F53',
                    }
                },
                type: 'value'
            },
            series: [
              {
                name: '实际完成数',
                data:  [220, 232, 201, 234, 290, 230, 220],
                type: 'line',               // 类型为折线图
                lineStyle: {                // 线条样式 => 必须使用normal属性
                    normal: {
                        color: '#8AE09F',
                    }
                },
              },
              {
                name: '计划完成数',
                data: [120, 200, 150, 80, 70, 110, 130],
                type: 'line',
                lineStyle: {
                    normal: {
                        color: '#FA6F53',
                    }
                },
              }
          ]
        };
      
      const myChart = echarts.init(document.getElementById("chartLineBox"));
      myChart.setOption(option);
      //随着屏幕大小调节图表
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
    //elem
        handleClick(tab, event) {
        console.log(tab, event);
      },
      filterHandler(value, row, column) {
        const property = column['property'];
        return row[property] === value;
      },
      filterHandlerOne(value, row, column) {
        const property = column['property'];
        return row[property] === value;
      },
      tableRowClassName({row, rowIndex}) {
        console.log('rowIndex',rowIndex)
        if ((rowIndex&1)===0) {
          return 'warning-row';
        } else{
          return 'success-row';
        }
        return '';
      }
    },
  }
</script>

  
<style scoped>
.all {
    display: flex;
    flex-wrap: wrap;
}
/deep/.el-table .warning-row {
    background: #f2f2f2;
}

/deep/.el-table .success-row {
    background: #ffffff;
}
.upleft .box-card {
    width: 800px;
    height: 350px;
    margin-right: 15px;
}

.upright .box-card {
    width: 800px;
    height: 350px;
    
}

.leftlower .box-card {
    width: 800px;
    height: 450px;
    margin-right: 15px;
    margin-top: 15px;
}

.rightlower .box-card {
    width: 800px;
    height: 450px;
    margin-top: 15px;
}

.text {
    font-size: 14px;
}

.item {
    margin-bottom: 18px;
}

.clearfix:before,
.clearfix:after {
    display: table;
    content: "";
}

.clearfix:after {
    clear: both
}

.box-card {
    width: 480px;
}
</style>