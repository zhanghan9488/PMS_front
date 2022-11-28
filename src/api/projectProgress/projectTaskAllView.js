import request from '@/router/axios'



/* 树形列表*/
export const getTreeList = (current, size, params) => {
  return request({
    url: '/api/projectTask/projectTask/allUserTask',
    method: 'get',
    params: {
      ...params,
      current,
      size
    }
  })
}
/* 任务详情查看*/
export const getProjectDetail = (id) => {
  return request({
    url: '/api/projectTask/projectTask/queryTask',
    method: 'get',
    params: {
      id
    }
  })
}
/* 任务新增*/
export const add = (data) => {
  return request({
    url: '/api/projectTask/projectTask/save',
    method: 'post',
    data: data
  })
}
/* 任务更新*/
export const update = (data) => {
  return request({
    url: '/api/projectTask/projectTask/update',
    method: 'post',
    data: data
  })
}
/* 任务删除*/
export const remove = (ids) => {
  return request({
    url: '/api/projectTask/projectTask/remove',
    method: 'post',
    params: {
      ids
    }
  })
}
/* 任务-根据计划工数和开始时间计算计划完成时间*/
export const getEndDate = (begin, days) => {
  return request({
    url: '/api/projectTask/projectTask/getEndDate',
    method: 'get',
    params: {
      begin,
      days
    }
  })
}
