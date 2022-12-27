<template>
    <basic-container>
        <el-row>
            <el-col>
                <avue-crud v-if="hisCityData" ref="crud" v-model="form" :option="option" :data="data"
                    :table-loading="loading" :page.sync="page" :search.sync="query" :span-method="spanMethod"
                    @search-change="searchChange" @search-reset="searchReset" @current-change="currentChange"
                    @size-change="sizeChange" @refresh-change="refreshChange" @on-load="onLoad" :cell-style="cellStyle"
                    @cell-click="cellClick">
                    <template slot-scope="{disabled,size}" slot="projectNameSearch">
                        <el-popover visible-arrow="false" :disabled="!visible" placement="bottom" trigger="click">
                            <el-input v-model="queryParams.projectName" placeholder="请输入项目名称"
                                style="padding-bottom: 5px" @input="getProjectOption()" />
                            <el-table :data="projectOption" border min-height="350px" highlight-current-row
                                header-cell-class-name="headerCellClassName" @row-click="rowClick">
                                <el-table-column :show-overflow-tooltip="true" property="projectName" label="项目名称"
                                    min-width="350px" />
                            </el-table>

                            <el-input slot="reference" v-model="query.projectName" size="mini" filterable
                                placeholder="项目名称" clearable @focus="getProjectOption" />
                        </el-popover>
                    </template>
                    <template slot-scope="{disabled,size}" slot="affiliatingAreaSearch">
            <el-select v-model="query.affiliatingArea" placeholder="请选择所属地市" clearable>
              <el-option
                v-for="item in dictData"
                :key="item.dictValue"
                :label="item.dictValue"
                :value="item.dictValue"/>
            </el-select>
          </template>
                    <template slot-scope="{row}" slot="menuLeft">
                        <el-button :loading="buttonLoading.export" type="primary" size="mini" icon="el-icon-download"
                            @click="rowExport(row)">导出</el-button>
                    </template>
                </avue-crud>
            </el-col>
        </el-row>
      
    </basic-container>
</template>
    
<script>
import { getStatistic } from '../../api/statisticalanalysis/defectStatistics'
import { getProjectOption } from "../../api/projectInfo/projectInfo"
import { getCityByManagerOption } from '../../api/projectProgress/workdailyall'
import { getToken } from '@/util/auth'
import { downloadXls } from '@/util/util'
import { mapGetters } from 'vuex'
import { dateNow } from '@/util/date'
import TaskAudit from './components/taskaudit'
import { exportBlob } from '@/api/common'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import func from '@/util/func'

export default {
    name: 'defectAllStatistics',
    // components: { TaskAudit },
    data() {
        return {
            msg: '全员任务缺陷统计',
            loading: false,
            viewVisible: false,
            buttonLoading: {
                export: false
            },
            page: {
                currentPage: 1,
                pageSize: 10
            },
            query: {
                queryStartDate: this.getMonth('s', 0),
                queryEndDate: this.getMonth('e', 0),
                affiliatingArea: '',
                ownerName: '',
            },
            form: {},
            data: [],
            option: {
                height: 'calc(70vh)',
                tip: false,
                border: true,
                index: true,
                indexLabel: '序号',
                indexWidth: '80',
                defaultExpandAll: true,
                searchBtnText: '查询',
                searchBtnIcon: 'el-icon-search',
                emptyBtnText: '重置',
                emptyBtnIcon: 'el-icon-refresh-left',
                searchSize: 'mini',
                searchShow: true,
                searchMenuSpan: 4,
                align: 'center',
                addBtn: false,
                menu: false,
                column: [

                    {
                        label: '项目人员',
                        prop: 'ownerName',
                        search: true,
                        searchSpan: 5,
                        searchLabel: '',
                        searchLabelWidth: 1,
                        searchPlaceholder: '请输入人员名称'
                    },
                    {
                        label: '岗位',
                        prop: 'postName',
                    },
                    {
                        label: '所属地市',
                        prop: 'affiliatingArea',
                        display: false,
                        search: true,
                        searchSpan: 4,
                        searchLabel: '',
                        searchLabelWidth: 1,
                        searchPlaceholder: '所属地市'

                    },
                    {
                        label: '提交缺陷数',
                        prop: 'submitCount',
                        display: false

                    },
                    {
                        label: '我的缺陷数',
                        prop: 'myDefectCount',
                        display: false

                    },
                    {
                        label: '完成缺陷数',
                        prop: 'finishCount',
                        display: false,
                    },
                    {
                        label: '',
                        prop: 'queryStartDate',
                        type: 'date',
                        dataType: 'string',
                        format: 'yyyy-MM-dd',
                        valueFormat: 'yyyy-MM-dd HH:mm:ss',
                        hide: true,
                        search: true,
                        searchSpan: 5,
                        searchLabel: '',
                        searchLabelWidth: 1,
                        searchPlaceholder: '请选择开始日期',
                        searchValue: ''

                    },
                    {
                        label: '',
                        prop: 'queryEndDate',
                        type: 'date',
                        dataType: 'string',
                        format: 'yyyy-MM-dd',
                        valueFormat: 'yyyy-MM-dd HH:mm:ss',
                        hide: true,
                        search: true,
                        searchSpan: 5,
                        searchLabel: '',
                        searchLabelWidth: 1,
                        searchPlaceholder: '请选择结束日期',
                        searchValue: '',
                        pickerOptions: {
                            disabledDate: this.disabledDate
                        }
                    }
                ]
            },
            hisCityData: false,
            dictData: [], // 地市
            queryParams: {
                size: 10,
                current: 1,
                projectName: ''
            },

            // 项目查询是否可见
            visible: false,
            projectOption: []

        }
    },
    computed: {
        ...mapGetters(['projectName']),
        $route: function () {
            this.$store.dispatch('SetHide', true)
        }
    },
    created() {
        this.getCityOption()
    },
    methods: {
        getCityOption() {
            getCityByManagerOption().then(res => {
                this.dictData = res.data.data
              if(this.dictData.length > 0) {
                this.query.affiliatingArea = this.dictData[0].dictValue
              }
                this.hisCityData = true
            })
        },
        getProjectOption() {
            this.visible = true
            getProjectOption(this.queryParams).then(res => { // 和右上角切换项目使用同一个接口
                const data = res.data.data
                this.projectOption = data.records
            })
        },
        selectionChange(list) {
            this.selectionList = list
        },
        searchReset() {
            this.query = {
                queryEndDate: '',
                queryStartDate: ''
            }
            this.onLoad(this.page)
        },
        searchChange(params, done) {
            this.query = params
            //   this.query.queryProjectId = this.projectId
            // this.query.queryOwnerName = this.query.ownerName
            this.page.currentPage = 1
            this.onLoad(this.page, params)
            done()
        },
        currentChange(currentPage) {
            this.page.currentPage = currentPage
        },
        sizeChange(pageSize) {
            this.page.pageSize = pageSize
        },
        refreshChange() {
            this.onLoad(this.page, this.query)
        },
        onLoad(page, params = {}) {
            this.loading = true
            this.loading = false
            getStatistic(page.currentPage, page.pageSize, Object.assign(params, this.query)).then(res => {
                const data = res.data.data
                this.page.total = data.total
                this.data = data.records
                this.loading = false
            })
        },
        // 导出
        rowExport() {
            const queryStartDate = func.toStr(this.query.queryStartDate)
            const queryEndDate = func.toStr(this.query.queryEndDate)
            const ownerName = func.toStr(this.query.ownerName)
            const affiliatingArea = func.toStr(this.query.affiliatingArea)
            this.$confirm('是否导出全员缺陷统计数据?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                NProgress.start()
                this.buttonLoading.export = true
                exportBlob(`/api/blade-projectDefect/projectDefect/exportProjectDefectStatistic?${this.website.tokenHeader}=${getToken()}&ownerName=${ownerName}&affiliatingArea=${affiliatingArea}&queryStartDate=${queryStartDate}&queryEndDate=${queryEndDate}`).then(res => {
                    downloadXls(res.data, `全员项目缺陷统计数据表${dateNow()}.xlsx`)
                    NProgress.done()
                    this.buttonLoading.export = false
                }).catch(() => {
                    this.buttonLoading.export = false
                })
            })
        },
        /* 当前日期
         * dates为数字类型，0代表今日,-1代表昨日，1代表明日，
         * 返回yyyy-mm-dd格式字符串，dates不传默认代表今日。
         * */
        getMonth(type, months) {
            var d = new Date();
            var year = d.getFullYear();
            var month = d.getMonth() + 1;
            if (Math.abs(months) > 12) {
                months = months % 12;
            };
            if (months != 0) {
                if (month + months > 12) {
                    year++;
                    month = (month + months) % 12;
                } else if (month + months < 1) {
                    year--;
                    month = 12 + month + months;
                } else {
                    month = month + months;
                };
            };
            month = month < 10 ? "0" + month : month;
            var date = d.getDate();
            var firstday = year + "-" + month + "-" + "01";
            var lastday = "";
            if (month == "01" || month == "03" || month == "05" || month == "07" || month == "08" || month == "10" || month == "12") {
                lastday = year + "-" + month + "-" + 31;
            } else if (month == "02") {
                if ((year % 4 == 0 && year % 100 != 0) || (year % 100 == 0 && year % 400 == 0)) {
                    lastday = year + "-" + month + "-" + 29;
                } else {
                    lastday = year + "-" + month + "-" + 28;
                };
            } else {
                lastday = year + "-" + month + "-" + 30;
            };
            var day = "";
            if (type == "s") {
                day = firstday;
            } else {
                day = lastday;
            };
            return day + ' 00:00:00';
        },
        // 结束时间限制
        disabledDate(time) {
            if (this.query.queryStartDate) {
                return time.getTime() < Date.parse(this.query.queryStartDate)
            }
        },
    },
    beforeRouteLeave(to, form, next) {
        this.$store.dispatch('SetHide', false)
        next()
    }



}
</script>
    
<style scoped>

</style>
