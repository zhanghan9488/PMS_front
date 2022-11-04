import request from '@/router/axios'

/* 我的任务--树形列表*/
export const getTreeList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/queryMyTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 任务更新*/
export const update = (data) => {
  return request({
    url: '/api/projectTask/projectTask/updateMyTask',
    method: 'post',
    params: {
      ...data,
    }
  })
}
/* 任务操作日志*/
export const taskOperationLog = (taskId) => {
  return request({
    url: '/api/projectTaskLog/projectTaskLog/list',
    method: 'get',
    params: {
      taskId,
    }
  })
}
