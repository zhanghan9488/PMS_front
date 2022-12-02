import request from '@/router/axios'

/* 树形列表
* 使用的url和进度计划一样
* */
export const getTreeList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/getTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 任务详情查看
* 项目和全员一样
* */
export const getTaskDetail = (id) => {
  return request({
    url: '/api/projectTask/projectTask/queryTask',
    method: 'get',
    params: {
      id
    }
  })
}

export const getToExamine = (id) => {
  return request({
    url: '/api/projectTask/projectTask/auditTask',
    method: 'post',
    params: {
      id
    }
  })
}
