<template>
  <div class="echart" id="mychart" :style="myChartStyle"></div>
</template>

<script>
  import * as echarts from 'echarts'
  import { getPersonalOverview } from "../../../../api/taskPanel/senior";

  export default {
        name: "personnelOverview",
      data() {
          return {
            msg: '人员概览',
            xData: [], //横坐标
            jdData: [ ], // 稼动数据
            kxData: [], // 空闲数据
            myChartStyle: { float: "left", width: "100%", height: "300px" } //图表样式
          }
      },
      created() {
        this.init()
      },
      methods: {
        async init() {
          await this.initData()
          await this.$nextTick(()=>{
            this.initEcharts()
            //这里成功取到了DOM元素
          })
          },
        initData() {
          return new Promise((resolve) => {
            getPersonalOverview().then(res => {
              const data = res.data.data
              for(const i in data) {
                this.xData.push(data[i].deptShortName)
                this.jdData.push(data[i].jdPersonTotal) //稼动
                this.kxData.push(data[i].kxPersonTotal) // 空闲
              }
              resolve();
              return
            })
          })

        },
        initEcharts() {
          // 基本柱状图
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            legend: {},
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: [
              {
                type: 'category',
                data: this.xData
              }
            ],
            yAxis: [
              {
                type: 'value'
              }
            ],
            series: [
              {
                name: '空闲人数',
                type: 'bar',
                stack: 'Ad',
                data: this.kxData
              },
              {
                name: '稼动人数',
                type: 'bar',
                stack: 'Ad',
                data: this.jdData
              }
            ]
          };
          const myChart = echarts.init(document.getElementById("mychart"));
          myChart.setOption(option);
          //随着屏幕大小调节图表
          window.addEventListener("resize", () => {
            myChart.resize();
          });
        }
      }
    }
</script>

<style scoped>

</style>
