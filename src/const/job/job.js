export default {
  size: 'small',
  expand: false,
  index: true,
  border: true,
  selection: true,
  column: [
    {
      label: "任务ID",
      prop: "jobId",
      display: false,
      hide: true,
    },
    {
      label: "任务名称",
      prop: "jobName",
      search: true,
    },
    {
      label: "任务组名",
      prop: "jobGroup",
      display: false,
      hide: true
    },
    {
      label: "调用目标字符串",
      prop: "invokeTarget",
    },
    {
      label: "cron执行表达式",
      prop: "cronExpression",
    },
    {
      label: "计划执行错误策略（1立即执行 2执行一次 3放弃执行）",
      prop: "misfirePolicy",
      hide: true,
    },
    {
      label: "是否并发执行",
      prop: "concurrent",
      display: false,
      hide: true,
    },
    {
      label: "状态",
      prop: "status",
      display: false,
      hide: true
    },
    {
      label: "创建者",
      prop: "createBy",
      display: false,
      hide: true,
    },
    {
      label: "创建时间",
      prop: "createTime",
      display: false,
      hide: true,
    },
    {
      label: "更新者",
      prop: "updateBy",
      display: false,
      hide: true,
    },
    {
      label: "更新时间",
      prop: "updateTime",
      display: false,
      hide: true,
    },
    {
      label: "备注信息",
      prop: "remark",
      span: 24,
    },
  ]
}
