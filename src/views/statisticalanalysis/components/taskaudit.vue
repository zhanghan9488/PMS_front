
<template>
    <el-row>
        <el-col>
            <group-tag label="操作记录" style="padding-bottom: 10px" />
            <avue-crud :data="logData" :option="logOption" :page.sync="dynamicPage" @current-change="allCurrentChange"
                @size-change="allSizeChange" />
        </el-col>
    </el-row>
</template>
<script>

import { getAudit } from '../../../api/statisticalanalysis/projectRejection'
export default {
    name: "TaskAudit",
    props: {
        postData: Object
    },
    data() {
        return {
            msg: "项目审核记录",
            loading: false,
            // 按钮loading
            buttonLoading: {
                export: false,
            },
            search: {},
            form: {},
            formOption: {
                submitBtn: false,
                emptyBtn: false,
                column: [
                    {
                        prop: "actualDays",
                        type: "datetime",
                    },
                ],
            },
            page: {
                pageSize: 10,
                currentPage: 1,
            },

            query: {

            },
            selectionList: [],
            data: [],
            logData: [],
            logOption: {
                height: 'calc(40vh)',
                tip: false,
                border: true,
                index: true,
                indexLabel: '序号',
                selection: false,
                searchShow: false,
                addBtn: false,
                delBtn: false,
                cellBtn: false,
                menu: false,
                column: [
                    {
                        label: '项目名称',
                        prop: 'projectName',
                        overHidden: true,
                        minWidth: 200,
                    }, {
                        label: '任务名称',
                        prop: 'taskName',
                        minWidth: 150,
                    }, {
                        label: '驳回种类',
                        prop: 'rejectType',
                        dataType: 'number',
                        dicUrl: '/api/blade-system/dict/dictionary?code=project_task_reject_type',
                        // dicMethod: 'post',
                        props: {
                            label: 'dictValue',
                            value: 'dictKey'
                        }
                    }, {
                        label: '驳回理由',
                        prop: 'remark',
                        minWidth: 150,
                    }, {
                        label: '审核人',
                        prop: 'createUserName',
                        minWidth: 100,
                    }, {
                        label: '操作时间',
                        prop: 'logDate',
                        minWidth: 120,
                    },
                ]
            },
        }
    },
    methods: {

        getTaskAudit() {
            getAudit(this.page.currentPage, this.page.pageSize, this.postData).then(res => {
                this.logData = res.data.data.records
            })
        },
    },
    getLogData() {
        taskOperationLog(this.logPage.currentPage, this.logPage.pageSize, this.logPage.descs, this.taskId).then(res => {
            const data = res.data.data
            this.logData = data.records
            this.logPage.total = data.total
        })
    },
    allcurrentChange(currentPage) {
        this.logPage.currentPage = currentPage
        this.getLogList(this.logPage)
    },
    allsizeChange(pageSize) {
        this.logPage.pageSize = pageSize
        this.getLogList(this.logPage)
    }
}


</script>
