export default {
  size: 'small',
  expand: false,
  index: true,
  border: true,
  selection: true,
  column: [
    {
      label: "任务日志ID",
      prop: "jobLogId",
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
      hide: true,
    },
    {
      label: "调用目标字符串",
      prop: "invokeTarget",
    },
    {
      label: "日志信息",
      prop: "jobMessage",
    },
    {
      label: "执行状态（0正常）",
      prop: "status",
    },
    {
      label: "异常信息",
      prop: "exceptionInfo",
      display: false,
      hide: true,
    },
    {
      label: "创建时间",
      prop: "createTime",
    },
  ]
}
